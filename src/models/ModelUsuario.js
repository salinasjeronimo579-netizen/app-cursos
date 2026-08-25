import { DataTypes } from "sequelize";
import conn from "../config/database";

const ModelUsuario = Sequelize.define('Usuario',{
    id:{type:DataTypes.INTEGER, primaryKey: true, autoIncrement:true},
    nombre: {type: DataTypes.STRING, allowNull: false},
    email: {type:DataTypes.STRING, allowNull: false, unique:true}
},{timestamps: false});

export default ModelUsuario;