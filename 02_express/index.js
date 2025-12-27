// when we have package.json then we have to npm run dev 
//else for excuting the single file we do node filename
const express = require("express")
const app = express()
let teas = [];
let nextId = 1;
app.use(express.json());// it is one of the important line it allow the server the accept the data which came in json formate without this line we cant get anything in  req object
app.get("/", (req, res) => {
  res.send("helloo world")
})
//add tea
app.post("/teas", (req, res) => {
  const { name, price } = req.body;
  const newTea = { id: nextId++, name, price }
  teas.push(newTea)
  res.status(200).json(newTea)
})
// printAllteas
app.get("/printTeas", (req, res) => {
  res.status(200).json(teas)
})
//printOnetea
app.post("/teaName/:id", (req, res) => {
  const param_Id = req.params.id;
  const searched_tea = teas.filter((tea) => parseInt(tea.id == param_Id))
  console.log(searched_tea)
  res.status(200).json(searched_tea)
})
app.post("/deleteTea/:id", (req, res) => {
  const Tea_id = req.params.id;
  const availableTea = teas.filter((tea) => tea.id != parseInt(Tea_id))
  if (!availableTea) {
    console.log("there is any problem in  poping")
  }

  res.status(200).json({
    "availableTea": availableTea
  })

})
app.put("/updateTea/:id", (req, res) => {
  const Tea_id = req.params.id;
  const { new_price } = req.body
  const choosenTea = teas.find((tea) => tea.id == parseInt(Tea_id))
  if (!choosenTea) {
    console.log("there is any problem in  updating")
  }
  console.log(new_price)
  choosenTea.price = new_price
  res.status(200).json({
    "Alltea": teas,
    "updatedTea": choosenTea,
  })

})
app.listen(3000, () => {
  console.log("server is listening")
})