module.exports = (sequelize, DataTypes) => {
    const Barang = sequelize.define('Barang', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        nama_barang: {
            type: DataTypes.STRING,
        },
        kategori: {
            type: DataTypes.STRING
        },
        jumlah: {
            type: DataTypes.STRING
        }
    });
    return Barang;
}