# JDK 21 for compiling and running Spring Boot.
FROM eclipse-temurin:21-jdk

# Working directory inside the container.
WORKDIR /app

# Copy the Maven Wrapper script.
COPY mvnw .

# Copy the Maven Wrapper files.
COPY .mvn .mvn

# Copy Maven dependency descriptor file.
COPY pom.xml .

# Make the Maven Wrapper script executable.
RUN chmod +x mvnw

# Download all dependencies.
RUN ./mvnw dependency:go-offline -B

# Port used by Spring Boot.
EXPOSE 8080

# Run the Spring Boot application using the Maven Wrapper.
CMD ["./mvnw", "spring-boot:run"]