# SPCEP
(**S**imulateur de **P**roduction et de **C**onsommation **E**lectrique **P**aramétrable)

---

## Getting Started

**1. Clone the repository**
```bash
git clone git@github.com:V1rgil-Organisation/SPCEP.git
cd SPCEP
```

**2. Create the environment file (and adjust the values in .env if needed)**
```bash
cp .env.example .env
```

**3. Build and run the containers** (to be done at least once)
```bash
docker compose up --build
```

**4. Access the services**

| Service               | URL                                   |
| --------------------- | ------------------------------------- |
| Frontend              | http://localhost:3000                 |
| Backend               | http://localhost:8080                 |
| Swagger UI            | http://localhost:8080/swagger-ui.html |
| OpenAPI specification | http://localhost:8080/v3/api-docs     |

**Docker Commands**

```bash
docker compose up # Start the containers (images already built)
docker compose down # Stop the containers
```
---

## Development
- **Frontend** : automatically reloaded on every change.
- **Backend** : need to recompile after each modification.


**Maven commands**
```bash
docker compose exec backend ./mvnw compile   # Compile the project
docker compose exec backend ./mvnw test      # Run tests
docker compose exec backend ./mvnw verify    # Run tests and check code quality
docker compose exec backend ./mvnw clean     # Clean the project
```
