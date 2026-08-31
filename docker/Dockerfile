# Build stage
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build

WORKDIR /src

# Copy project file
COPY backend/EmployeeManagement.Api/EmployeeManagement.Api.csproj backend/EmployeeManagement.Api/

# Restore dependencies
RUN dotnet restore backend/EmployeeManagement.Api/EmployeeManagement.Api.csproj

# Copy backend source code
COPY backend/EmployeeManagement.Api/ backend/EmployeeManagement.Api/

# Publish application
RUN dotnet publish backend/EmployeeManagement.Api/EmployeeManagement.Api.csproj \
    -c Release \
    -o /app/publish \
    /p:UseAppHost=false


# Runtime stage
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final

WORKDIR /app

COPY --from=build /app/publish .

EXPOSE 8080

ENTRYPOINT ["dotnet", "EmployeeManagement.Api.dll"]