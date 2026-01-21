import { app } from './app';
import { config } from './config/index';

app.listen(config.port, () => {
  console.log(`[Server]: API Service is running at http://localhost:${config.port}`);
});