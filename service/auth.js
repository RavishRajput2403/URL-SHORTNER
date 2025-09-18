const jwt = require('jsonwebtoken');
const secret = "Ravish$123@$"

function setUser(user) {
      return jwt.sign({
            _id: user._id,
            email: user.email,
      },
            secret);
}

function getUser(token) {
      if (!token) return null;
      console.log("👉 Incoming token:", token);   
      try {
            return jwt.verify(token, secret);
      } catch (err) {
            console.error("JWT error:", err.message);
            return null;
      }
}


module.exports = {
      setUser,
      getUser,
}