import mongoose from 'mongoose';

const categoriasSchema = mongoose.Schema({
    Imagen : {
        type: String,
        required: true,
        trim : true,
    },
    CategoriaNombre : {
        type: String,
        required: true,
        trim : true,
    },
    Descripcion : {
        type: String,
        required: true,
        trim : true,
    }
},
{
    timestamps: true,
}
);

const Categoria = mongoose.model('Categorias', categoriasSchema);
export default Categoria;

