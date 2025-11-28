FRONTEND-
cd frontend
npm install
npm run dev

BACKEND-
mvn spring-boot:run

MAKE SURE MYSQL IS OPEN AND turotdb IS RUNNING

DOCKER-
docker compose build



docker login



kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/frontend-deployment.yaml
kubectl apply -f k8s/ingress.yaml

kubectl get pods

kubectl get svc

kubectl get ingress
