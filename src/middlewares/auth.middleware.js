const jwt = require('jsonwebtoken')


async function authArtist(req, res, next) {

    const token = req.cookies.token 
    
    if (!token) {
        return res.status(401).json({
            message: "unauthorized "
        })
    }

     try {
        
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if (decoded.role !== "artist") {
            return res.status(403).json({
                message: "you cannot make changes due to lack privilege"
            })
        }

        req.user = decoded 
        next()

    } catch (err) {
        
        console.log(err);
        
        return res.status(401).json({
            message: "unaouthorized user"
        })
    }

}

async function authUser(req, res, next) {
    
    const token = req.cookies.token;

    if (!token) {
        res.status(401).json({
            message: "unauthorized"
        })
    }

    try {
        
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (decoded.role !== "user") {
            res.status(401).json({
                message: "you don't have acess"
            })
        }

        req.user = decoded;
        next()

    }catch (err) {
        console.log(err);
        res.status(401).json({
            message: "unauthorized"
        })  
        
    }
}

module.exports = {authArtist, authUser}