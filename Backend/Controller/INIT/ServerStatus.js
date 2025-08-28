const ServerStatus = {
  ServerStatus: (req, res) => {
    res.status(200).send({
      status: true,
      message: "La API funciona correctamente",
    });
  },
};

export default ServerStatus;
