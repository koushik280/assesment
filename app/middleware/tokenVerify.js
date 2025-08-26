const jwt = require('jsonwebtoken');

const Auth=(req, res, next)=> {
    // Get token from cookies
    const token = req.cookies.token;

    if (!token) {
        req.flash('error_msg', 'Please login to access this page.');
        return res.redirect('/login');
    }

    try {
        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'mySecretKey');

       
        req.user = decoded;
        next();
    } catch (err) {
        console.error('JWT verification failed:', err.message);
        req.flash('error_msg', 'Session expired or invalid. Please login again.');
        return res.redirect('/login');
    }
}

module.exports = Auth;
