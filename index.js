import express from "express"
import axios from "axios"

const app = express();
const port = 3000;
const uvURL = "https://api.openuv.io/api/v1/uv?"
const mylat = 29.973430;
const mylng = 31.284678;
const yourAPIKey = "openuv-1wrnvrmfv48j79-io"


app.use(express.static('public'))

app.get("/", async (req, res) => {
    try {
        const result = await axios.get(`${uvURL}&lat=${mylat}&lng=${mylng}`,{
            headers:{
                "x-access-token":yourAPIKey
            }
    });
        console.log(result.data.result);
        res.render("index.ejs", { myuv: JSON.stringify(result.data.result.uv)});
    } catch (error) {
        res.render("index.ejs", { myuv: "Hellos"});
    }
    });
    
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})