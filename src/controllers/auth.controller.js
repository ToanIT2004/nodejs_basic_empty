const login = (req, res, next) => {
   try {
      const { email, password } = req.body
      console.log(email);
      console.log(password);

      res.status(200).json("Hello Login")
   } catch (error) {
      next(error)
   }
}

module.exports = {
   login
}