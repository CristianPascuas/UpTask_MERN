import mongoose from 'mongoose';

const proyectosSchema = new mongoose.Schema({
    nombre:{
        type: String,
        trim: true,
        required: true
    },
    descripcion:{
        type: String,
        trim: true,
        required: true
    },
    fechaEntrega:{
        type: Date,
        required: true,
        default: Date.now()
    },
    cliente:{
        type: String,
        trim: true,
        required: true
    },
    creador:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Usuario"
    },
    colaboradores:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Usuario"
    }],
    tareas:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tarea",
    }],
    estado:{
        type: Boolean,
        default: false
    } 
}, {
    timestamps: true
});

const Proyecto = mongoose.model('Proyecto', proyectosSchema);

export default Proyecto;