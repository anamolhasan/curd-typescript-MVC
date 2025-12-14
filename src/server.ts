import app from "./app";
import config from "./config";


app.listen(config.port, ()=> {
    console.log(`Example server is running http://localhost:${config.port}`)
})