const bcrypt = require('bcrypt');
const User = require("../models/User");

const auth = require("../auth");

module.exports.registerUser = async (req, res) => {
  if (!req.body.email.includes("@")) {
    return res.status(400).send({ error: "Email invalid" });
  } else if (req.body.password.length < 8) {
    return res.status(400).send({ error: "Password must be at least 8 characters" });
  }

  try {
    const existingUser = await User.findOne({ email: req.body.email });

    if (existingUser) {
      return res.status(409).send({ message: "Email already registered" }); // ✅ duplicate check
    }

    let newUser = new User({
      email: req.body.email,
      password: bcrypt.hashSync(req.body.password, 10),
    });

    const savedUser = await newUser.save();

    return res.status(201).send({
      message: "Registered Successfully",
      user: {
        _id: savedUser._id,
        email: savedUser.email,
      },
    });
  } catch (err) {
    console.error("Error in saving: ", err);
    return res.status(500).send({ error: "Error in save" });
  }
};


module.exports.loginUser = (req,res) => {

	if(req.body.email.includes("@")){
		return User.findOne({ email : req.body.email })
		.then(result => {


			if(result == null){
				return res.status(404).send({ error: "No Email Found" });
			} else {

				const isPasswordCorrect = bcrypt.compareSync(req.body.password, result.password);
				if (isPasswordCorrect) {

					return res.status(200).send({ access : auth.createAccessToken(result)})

				} else {

					return res.status(401).send({ message: "Email and password do not match" });

				}

			}

		})
		.catch(err => err);
	} else {
	    return res.status(400).send(false)
	}
};


// Updates

module.exports.getProfile = (req, res) => {
  return User.findById(req.user.id)
    .then((user) => {
      if (!user) {
        // if the user is not found'.
        return res.status(404).send({ error: "User not found" });
      } else {
        // if the user is found, return the user.
        const { password, ...cleanUser } = user.toObject();
        return res.status(200).send({ user: cleanUser });
      }
    })
    .catch((error) => errorHandler(error, req, res));
};
