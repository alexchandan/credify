# Deploy the Credify API with Docker on AWS

Run the commands below from the repository root. The Dockerfile needs the root
pnpm workspace and lockfile, so `server/` alone cannot be the build context.
The image contains compiled JavaScript and production dependencies, runs as the
unprivileged `node` user, logs to stdout, and checks `GET /health` on port 5000.

## Run on EC2 or locally

Install Docker Engine and the Compose plugin on your host, then copy the
repository there and configure the runtime environment:

```bash
cp server/.env.production.example server/.env.production
chmod 600 server/.env.production
```

Edit `server/.env.production` with your production credentials and frontend
origin. Generate a different value for each JWT secret with `openssl rand -hex 32`.
Keep `EMAIL_FROM` unquoted in this file so it also works with `docker run --env-file`.
Environment files and private keys are excluded from the Docker build context.

Use MongoDB Atlas with a replica set (the API uses transactions), and allow
network access from your AWS deployment. MongoDB, Cloudinary, and Resend remain
external services. The server starts listening only after MongoDB connects.

```bash
docker compose up -d --build
docker compose ps
docker compose logs --tail=100 server
curl --fail http://localhost:5000/health
```

Compose publishes port 5000. In AWS, terminate HTTPS at an Application Load
Balancer or a reverse proxy, forward to port 5000, and restrict the instance's
security group to that proxy/load balancer. Set the load balancer health check
path to `/health`. The production server trusts one proxy hop; use a topology
with one trusted proxy between clients and the API.

Point the frontend's server-side `API_PROXY_TARGET` to the API URL ending in
`/api/v1`, and set `CLIENT_ORIGIN` to the frontend's actual origin.

To rebuild after updating the source, run `docker compose up -d --build` again.
To stop the service, run `docker compose down`.

## Build an image without Compose

```bash
docker build -f server/Dockerfile -t credify-server:local .
docker run -d --name credify-server --restart unless-stopped --init \
  --env-file server/.env.production -p 5000:5000 credify-server:local
```

## Push to Amazon ECR

With AWS CLI credentials authorized to create an ECR repository and push images:

```bash
export AWS_REGION=ap-south-1
export AWS_ACCOUNT_ID=123456789012
export ECR_REPOSITORY=credify-server
export IMAGE_TAG=v1
export ECR_REGISTRY="${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com"

# Run once for a new repository.
aws ecr create-repository --region "$AWS_REGION" \
  --repository-name "$ECR_REPOSITORY" --image-tag-mutability IMMUTABLE

aws ecr get-login-password --region "$AWS_REGION" | \
  docker login --username AWS --password-stdin "$ECR_REGISTRY"

# Use linux/arm64 instead if your AWS compute uses Graviton/ARM64.
docker build --platform linux/amd64 -f server/Dockerfile \
  -t "$ECR_REGISTRY/$ECR_REPOSITORY:$IMAGE_TAG" .
docker push "$ECR_REGISTRY/$ECR_REPOSITORY:$IMAGE_TAG"
```

Use a new `IMAGE_TAG` for each release because the repository is immutable.
See the [AWS ECR image push guide](https://docs.aws.amazon.com/AmazonECR/latest/userguide/docker-push-ecr-image.html).

## Run the image on ECS/Fargate

Create a task definition using the ECR image URI, the matching CPU architecture,
and container port 5000. Set `NODE_ENV=production`, `PORT=5000`, and
`CLIENT_ORIGIN`. Supply credentials from AWS Secrets Manager or SSM Parameter
Store using the task definition's `secrets` entries; give the task execution
role permission to read them and pull from ECR. Configure `awslogs` for CloudWatch.

ECS does not inherit Dockerfile health checks automatically. Configure a task
health check using `CMD-SHELL` and the same Node command from the Dockerfile,
with interval 30, timeout 5, startPeriod 60, and retries 3. Configure the service's
load balancer target group for HTTP port 5000 and health path `/health`.
Ensure tasks can reach Atlas, Cloudinary, and Resend through outbound networking.
See the [ECS health check guide](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/healthcheck.html)
for task health check behavior.

These files prepare the image and an EC2 Compose service; they do not provision
AWS infrastructure or deploy to your AWS account.
