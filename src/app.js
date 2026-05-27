let express = require("express");
const TaskModel = require("./model/task.model");
let app = express()


app.use(express.json())

app.post('/api/notes', async (req, res) => {
    let { title, description } = req.body;
    if (!title || !description) {
        return res.status(400).json({
            message: "all field are required"
        })
    }
    if (title.trim().length < 3) {
        return res.status(401).json({
            message: "title character is greater than 3"
        })
    }
    if (title.trim().length < 10) {
        return res.status(401).json({
            message: "description character is greater than 10"
        })
    }

    let newNots = await TaskModel.create({
        title,
        description
    })

    return res.status(201).json({
        message: "note created",
        note: newNots
    })
})

app.get('/api/notes', async (req, res) => {
    let notes = await TaskModel.find()

    return res.status(201).json({
        message: "data fetched",
        note: notes
    })
})

app.put('/api/notes/update/:id', async (req, res) => {
    let { id } = req.params.id;
    let { title, description } = req.body;

    let updateNode = await TaskModel022.findByIdAndUpdate(
        id, {
        title,
        description
    },
        {
            new: true
        }
    )

    return res.status(200).json({
        message: "note updated",
        note: updateNode
    })
})

app.delete('/api/notes/delete/:id', async (req, res) => {
    let { id } = req.params.id;
    let deleteNode = await TaskModel.findByIdAndDelete(id)
    // let softDelete = localStorage.setItem('softDelet',deleteNode) 
    // console.log(softDelete);
    

    return res.status(200).json({
        message: "note deleted",
        note: deleteNode
    })
})
module.exports = app