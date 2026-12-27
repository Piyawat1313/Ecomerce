Object.assign(process.env, {
    DATABASE_URL: "postgresql://postgres:1234@localhost:5432/ecommerce_test",
    HOST: "localhost",
    PORT: "3000",
    REDIS_URL: "redis://localhost:6379",
    SECRET: "test-secret",
});