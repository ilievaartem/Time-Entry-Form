import dotenv from "dotenv";
import { createServer } from "./server";

dotenv.config();

const app = createServer();
const port = Number(process.env.PORT) || 3001;

app.listen(port, () => {
  console.log(`API running on port ${port}`);
});
