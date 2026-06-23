FROM eclipse-temurin:17-jdk-alpine

WORKDIR /app

# Copy pom and build files
COPY pom.xml ./

# Copy source code
COPY src ./src

# Build the application
RUN apt-get update && apt-get install -y maven && \
    mvn clean package -DskipTests

# Run the application
CMD ["java", "-jar", "target/job-tracker-api-0.0.1-SNAPSHOT.jar"]
