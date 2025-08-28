import DBManager from "../../Services/DBManager.js";

const Auth = {
  Login(req, res) {
    const { user, password } = req.body;
    const db = new DBManager();

    db.login(user, password)
      .then((response) => {
        db.closeConnection()
          .then(() => {})
          .catch((err) => console.log(err));

        if (response.status) {
          return res.status(200).send({
            status: true,
            accountInfo: response.accountInfo,
          });
        } else {
          return res.status(200).send({
            status: false,
            message: response.message,
          });
        }
      })
      .catch((err) => {
        db.closeConnection()
          .then(() => {})
          .catch((err) => console.log(err));
        return res.status(500).send({
          status: false,
          message: "Hubo un error interno: \n" + err.message,
        });
      });
  },

  Register(req, res) {
    const { user, email, password, shop } = req.body;

    const db = new DBManager();
    db.insertUserData(user, email, password, shop)
      .then((response) => {
        db.closeConnection()
          .then(() => {})
          .catch((err) => console.log(err));

        if (response.status) {
          return res.status(200).send({
            status: true,
            response: response.message,
          });
        } else {
          return res.status(200).send({
            status: false,
            response: response.message,
          });
        }
      })
      .catch((err) => {
        db.closeConnection()
          .then(() => {})
          .catch((err) => console.log(err));
        return res.status(500).send({
          status: false,
          message: "Hubo un error interno: \n" + err.message,
        });
      });
  },

  shopInfo(req, res) {
    const userToken = req.get("userToken");
    const id = req.params.id;

    const db = new DBManager();
    db.getTokenInfo(userToken)
      .then((response) => {
        if (response.status) {
          if (response.accountInfo.tienda == id) {
            db.getShopInfo(id).then((response) => {
              db.closeConnection()
                .then(() => {})
                .catch((err) => console.log(err));
              if (response.status) {
                return res.status(200).send({
                  status: true,
                  shopToken: response.shopToken[0].apiToken,
                  shopName: response.shopToken[0].nombre,
                });
              }
            });
          } else {
            return res.status(200).send({
              status: false,
              message: "No tienes permisos para hacer eso.",
            });
          }
        } else {
          return res.status(200).send({
            status: false,
            message: "El token no es válido.",
          });
        }
      })
      .catch((err) => {
        db.closeConnection()
          .then(() => {})
          .catch((err) => console.log(err));
        return res.status(500).send({
          status: false,
          message: "Hubo un error interno: \n" + err.message,
        });
      });
  },

  TokenValidation(req, res) {
    const { token } = req.body;

    const db = new DBManager();
    db.getTokenInfo(token)
      .then((response) => {
        db.closeConnection()
          .then(() => {})
          .catch((err) => console.log(err));

        if (response.status) {
          return res.status(200).send({
            status: true,
            message: "El token es válido.",
            accountInfo: response.accountInfo,
          });
        } else {
          return res.status(200).send({
            status: false,
            message: "El token no es válido.",
          });
        }
      })
      .catch((err) => {
        db.closeConnection()
          .then(() => {})
          .catch((err) => console.log(err));
        return res.status(500).send({
          status: false,
          message: "Hubo un error interno: \n" + err.message,
        });
      });
  },

  getShopLink(req, res) {
    const id = req.params.id;

    const db = new DBManager();
    db.getShopInfo(id).then((response) => {
      db.closeConnection()
        .then(() => {})
        .catch((err) => console.log(err));
      if (response.status) {
        return res.status(200).send({
          status: true,
          shopName: `https://${response.shopToken[0].nombre}.sellify.vip`,
        });
      }
    });
  },
};

export default Auth;
