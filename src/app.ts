
import express, { Request, Response } from "express";

const app = express();

app.use(express.json());

app.get("/", (req: Request, res: Response): any => {
  return res.send("Hello, World!");
});

app.listen(3000, ():void => {
  console.log("Server is running on http://localhost:3000");
});


export default app;