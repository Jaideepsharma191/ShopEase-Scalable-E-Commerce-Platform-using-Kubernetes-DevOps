# ShopEase - Scalable E-Commerce Application 🛒

**“ShopEase – Scalable E-Commerce Web Application with Kubernetes Auto-Scaling and Real-Time Monitoring on AWS (Prometheus and Grafana)”**

ShopEase is a production-grade, cloud-native e-commerce web application engineered to demonstrate high-availability, scalability, and robust real-time monitoring.

## 🧱 Architecture & Tech Stack
- **Frontend**: React (Vite), HTML5, custom premium CSS mapping generated via Stitch UI.
- **Backend**: Node.js/Express REST API.
- **Database**: MongoDB.
- **Containerization**: Docker (multi-stage builds).
- **Orchestration**: Kubernetes (AWS EKS or local Minikube/Docker K8s).
- **Observability**: Prometheus & Grafana (Visualizing traffic/performance).
- **Auto-Scaling**: Horizontal Pod Autoscaler (HPA) targeting CPU utilization.
- **Load Testing**: k6.

## 🚀 Deployment Guide (Kubernetes)

Ensure you have a running Kubernetes cluster and `kubectl` configured.

### 1. Build Docker Images Locally (Optional)
If running on a local cluster like minikube, build the images:
```bash
docker build -t shopease-frontend:latest ./shopease-frontend
docker build -t shopease-backend:latest ./shopease-backend
```

### 2. Apply Kubernetes Manifests
Navigate to the `kubernetes` folder and deploy:
```bash
# 1. Deploy Database
kubectl apply -f kubernetes/mongodb.yaml

# 2. Deploy Background & API
kubectl apply -f kubernetes/backend.yaml

# 3. Deploy Frontend GUI
kubectl apply -f kubernetes/frontend.yaml

# 4. Deploy Observability Stack
kubectl apply -f kubernetes/prometheus-config.yaml
kubectl apply -f kubernetes/prometheus-deployment.yaml
kubectl apply -f kubernetes/grafana.yaml
kubectl apply -f kubernetes/alertmanager.yaml

# 5. Optional: Apply Ingress (if using an Ingress controller)
kubectl apply -f kubernetes/ingress.yaml
```

### 3. Verify Deployment
```bash
kubectl get pods
kubectl get services
kubectl get hpa
```
Access the application by port-forwarding the frontend:
```bash
kubectl port-forward service/shopease-frontend-service 8080:80
```
Then visit `http://localhost:8080`.

## 📊 Local Setup: Prometheus and Grafana (Kubernetes)

If you strictly want to run the monitoring stack locally using Kubernetes (and **not** by Docker Compose), follow these specific steps on your local Minikube or Docker Desktop cluster.

### 1. Deploy Prometheus and Grafana
Apply the explicit Kubernetes manifests for the observability suite:
```bash
# Apply Prometheus ConfigMap
kubectl apply -f kubernetes/prometheus-config.yaml

# Deploy Prometheus Pod & Service
kubectl apply -f kubernetes/prometheus-deployment.yaml

# Deploy Grafana Pod & Service
kubectl apply -f kubernetes/grafana.yaml
```

### 2. Access the Monitoring GUIs Locally
Since we are using local Kubernetes without an external cloud provisioner, use `port-forward` to view the dashboards:

**To view Prometheus:**
```bash
kubectl port-forward svc/prometheus-service 9090:9090
```
Visit `http://localhost:9090` in your web browser.

**To view Grafana:**
```bash
kubectl port-forward svc/grafana-service 3000:3000
```
Visit `http://localhost:3000` in your web browser (default login: `admin`/`admin`).

## 📈 Auto-Scaling and Flash Sale Simulation

A core feature of ShopEase is its ability to auto-scale under load. We simulate a "Flash Sale" using **k6**.

### Running the Load Test
1. Make sure your local K8s cluster supports metrics servers (e.g., `minikube addons enable metrics-server`).
2. Run the load test script:
```bash
k6 run load-test.js
```

### Expected Behavior
- **k6** sends a huge spike of traffic (up to 200 concurrent users).
- **Prometheus** scrapes high CPU usage from `.shopease-backend`.
- **HPA** dynamically detects the CPU threshold (>50%) and scales the replica set up from 2 up to 10 max replicas.
- **Grafana** (accessible via `kubectl port-forward svc/grafana-service 3000:3000`) visually graphs the rising request rate and pod generation.

## ☁️ AWS EC2 Deployment Guide

If you wish to deploy ShopEase onto AWS EC2 instances (e.g., using Docker Compose instead of fully managed EKS), follow these steps:

### 1. Provision EC2 Instance
- Launch an **Ubuntu Server 22.04 LTS** EC2 instance (t3.medium recommended for the stack).
- Configure the Security Group to allow inbound traffic on:
  - **Port 22** (SSH)
  - **Port 80** (HTTP - Frontend)
  - **Port 5000** (Backend API - Optional if routing via reverse proxy)
  - **Port 3000** (Grafana Monitoring)
  - **Port 9090** (Prometheus)

### 2. Connect and Install Dependencies
SSH into your EC2 instance and install Docker and Docker Compose:
```bash
sudo apt update -y
sudo apt install docker.io docker-compose -y
sudo systemctl enable docker
sudo systemctl start docker
sudo usermod -aG docker ubuntu
```
*(Log out and log back in to apply Docker permissions)*

### 3. Clone Repository & Deploy
Clone the repository onto the instance:
```bash
git clone <your-repo-link>
cd shopease
```

Build and run the entire stack in the background:
```bash
docker-compose up -d --build
```

### 4. Verification
- Visit `http://<EC2-PUBLIC-IP>:80` to view the ShopEase Frontend.
- Visit `http://<EC2-PUBLIC-IP>:3000` to view the Grafana Dashboard.
- Visit `http://<EC2-PUBLIC-IP>:9090` to view Prometheus targets.

## ☸️ AWS EC2 Kubernetes Deployment (K3s)

If you wish to run the full Kubernetes deployment directly on an EC2 instance instead of AWS EKS, you can install a lightweight Kubernetes distribution like **K3s**.

### 1. Install K3s on EC2
SSH into your Ubuntu instance and run:
```bash
curl -sfL https://get.k3s.io | sh -
```

### 2. Configure Kubectl Access
Copy the generated cluster configuration to your user directory:
```bash
mkdir -p ~/.kube
sudo cp /etc/rancher/k3s/k3s.yaml ~/.kube/config
sudo chown $(id -u):$(id -g) ~/.kube/config
export KUBECONFIG=~/.kube/config
```

### 3. Deploy ShopEase Manifests
With K3s running, you can apply the exact same Kubernetes manifests:
```bash
# Apply standard Deployments, Services, and HPA
kubectl apply -f kubernetes/mongodb.yaml
kubectl apply -f kubernetes/backend.yaml
kubectl apply -f kubernetes/frontend.yaml

# Apply the Monitoring Stack
kubectl apply -f kubernetes/prometheus-config.yaml
kubectl apply -f kubernetes/prometheus-deployment.yaml
kubectl apply -f kubernetes/grafana.yaml
kubectl apply -f kubernetes/alertmanager.yaml
```

To expose the frontend, change `shopease-frontend-service` type in `kubernetes/frontend.yaml` to `NodePort`, or utilize K3s's built-in Traefik Ingress controller!

---
**Prepared For**: Advanced DevOps, Cloud & Kubernetes Implementation Demonstration
