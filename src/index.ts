import { Hono } from "hono";

const app = new Hono();

app.get("/", (c) => {
	return c.json({hello: "world"});
});
app.get("/me", (c) => {
	return c.json({me: "Safwan P"});
});

export default app
