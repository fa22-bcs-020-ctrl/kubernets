# 🚀 Kubernetes Beginner Lab Challenge

A hands-on DevOps lab to learn Kubernetes fundamentals by deploying a Node.js application.

## 📋 Prerequisites

- Docker Desktop (with Kubernetes enabled) OR Minikube
- kubectl installed and configured
- Git installed
- Node.js 18+ (for local development)

## 📂 Project Structure

```
.
├── app.js                    # Node.js application
├── package.json              # Node.js dependencies
├── Dockerfile                # Container image definition
├── .gitignore                # Git ignore rules
├── k8s/
│   ├── deployment.yaml       # Kubernetes Deployment manifest
│   └── service.yaml          # Kubernetes Service manifest
└── .github/
    └── workflows/
        └── ci.yml            # GitHub Actions CI pipeline
```

## ✅ Lab Tasks

### Task 1: Clone or Setup Repository
This repository is your starter template. It contains a simple Node.js application that displays "Hello from Kubernetes!".

### Task 2: Build and Test Docker Image Locally

```bash
# Build the image
docker build -t kube-lab-app:v1 .

# Run the container
docker run -p 8080:8080 kube-lab-app:v1

# Test in another terminal
curl http://localhost:8080
```

**Expected Output:** You should see an HTML page with "🚀 Hello from Kubernetes!"

### Task 3: Push Code to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Kubernetes lab app"
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/<REPO-NAME>.git
git push -u origin main
```

### Task 4: Kubernetes Manifests (Already Included!)

The `k8s/` folder contains two manifests:

- **deployment.yaml**: Deploys 2 replicas of the app
- **service.yaml**: Exposes the app via NodePort on port 30080

### Task 5: Enable Local Kubernetes

**Option A: Docker Desktop**
1. Open Docker Desktop settings
2. Go to **Kubernetes** tab
3. Check **Enable Kubernetes**
4. Wait for it to start

**Option B: Minikube**
```bash
minikube start
```

### Task 6: Load Docker Image into Kubernetes

**For Docker Desktop:**
No action needed—Docker Desktop shares the same engine.

**For Minikube:**
```bash
minikube image load kube-lab-app:v1
```

### Task 7: Apply Kubernetes Manifests

```bash
# Apply all manifests in the k8s/ folder
kubectl apply -f k8s/

# Check pod status
kubectl get pods

# Check service status
kubectl get svc

# Expected output:
# NAME                                  READY   STATUS    RESTARTS   AGE
# kube-lab-deployment-xxxxx-xxxxx      1/1     Running   0          10s
# kube-lab-deployment-xxxxx-xxxxx      1/1     Running   0          10s
```

### Task 8: Access the Application

**For Docker Desktop:**
```bash
# Open in browser
http://localhost:30080
```

**For Minikube:**
```bash
minikube service kube-lab-service
```

**Expected Result:** Browser shows "🚀 Hello from Kubernetes!" with pod hostname and timestamp.

### Task 9: Troubleshoot a Broken Deployment

A broken version of the deployment is provided in `k8s/deployment-broken.yaml`. This includes intentional errors.

**Common Issues to Look For:**
- ❌ Wrong port in container spec (8081 instead of 8080)
- ❌ Wrong selector label (app: wrong-app instead of app: kube-lab-app)
- ❌ Wrong image tag (kube-lab-app:v2 instead of v1)
- ❌ Typo in metadata name

**Debugging Steps:**

```bash
# View pod logs
kubectl logs -f <POD-NAME>

# Describe pod for events
kubectl describe pod <POD-NAME>

# Check deployment status
kubectl describe deployment kube-lab-deployment

# View resource issues
kubectl get events --sort-by='.lastTimestamp'
```

**Fix the Deployment:**

1. Identify the issue in the manifest
2. Edit `k8s/deployment.yaml`
3. Reapply:
```bash
kubectl apply -f k8s/deployment.yaml
```

### Task 10: GitHub Actions CI Pipeline

A CI workflow is included in `.github/workflows/ci.yml`. It runs automatically on every push:

✅ Installs dependencies (`npm install`)  
✅ Runs tests (`npm test`)  
✅ Runs linting (`npm run lint`)  
✅ Builds Docker image (`docker build`)

**View CI Results:**
1. Push code to GitHub
2. Go to **Actions** tab in your repository
3. View workflow run status

## 🛠️ Useful kubectl Commands

```bash
# Get all resources
kubectl get all

# Get specific resource type
kubectl get pods
kubectl get svc
kubectl get deployments

# Describe a resource
kubectl describe pod <POD-NAME>
kubectl describe svc kube-lab-service

# View logs
kubectl logs <POD-NAME>
kubectl logs -f <POD-NAME>  # Follow logs

# Port forward (alternative to NodePort)
kubectl port-forward svc/kube-lab-service 8080:8080

# Delete resources
kubectl delete pod <POD-NAME>
kubectl delete deployment kube-lab-deployment
kubectl delete svc kube-lab-service

# Apply and delete manifests
kubectl apply -f k8s/
kubectl delete -f k8s/
```

## 📚 Learning Resources

- [Kubernetes Basics](https://kubernetes.io/docs/tutorials/kubernetes-basics/)
- [Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)
- [Services](https://kubernetes.io/docs/concepts/services-networking/service/)
- [Docker Best Practices](https://docs.docker.com/develop/dev-best-practices/)
- [GitHub Actions Docs](https://docs.github.com/en/actions)

## ✨ Troubleshooting Tips

| Issue | Solution |
|-------|----------|
| Pods stuck in pending | Check `kubectl describe pod` for resource constraints |
| CrashLoopBackOff status | Check logs: `kubectl logs <POD-NAME>` |
| Connection refused | Verify service endpoints: `kubectl get endpoints` |
| Image not found | Ensure image is loaded: `docker images` |
| NodePort not accessible | Check firewall and verify port: `kubectl get svc` |

## 🎯 Success Criteria

✅ App builds successfully with Docker  
✅ 2 pods running in Kubernetes cluster  
✅ Service accessible via NodePort  
✅ Can access "Hello from Kubernetes!" in browser  
✅ Deployment issues can be identified and fixed  
✅ GitHub repository has CI workflow configured  

## 📝 Notes

- The app runs on port 8080 inside the container
- NodePort 30080 is used to access the app from your machine
- The deployment uses `imagePullPolicy: Never` for local images
- Resource limits are set to ensure proper scheduling
- LivenessProbe checks the app health every 10 seconds

---

**Happy Learning! 🎓**
