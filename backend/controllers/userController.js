const registerUser = (req, res) => {

    console.log(req.body);

    res.json({
        success: true,
        message: "User registered successfully"
    });

};

module.exports = {
    registerUser
};