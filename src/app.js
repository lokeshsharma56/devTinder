const express = require("express")
const app = express();
const port = 3000;

app.use((req, res) => {
    res.send("without request handler")
})

app.use("/test", (req, res) => {
    res.send("Server started with request handler - /test")
})

app.use("/main", (req, res) => {
    res.send(" with request handler - /main")
})

app.listen(port, () => {
    console.log("Server started running on port " + port)
})
