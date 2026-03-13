var router = require('express').Router();
const { requiresAuth } = require('express-openid-connect');

router.get('/', function (req, res, next) {
    if(req.query.hasOwnProperty('silentrelogin')) {
        res.oidc.login({
            authorizationParams: {
                max_age: 0,
                redirect_uri: 'http://localhost:4200/callback',
                kc_idp_hint: 'ExternalIDP'
            },
            returnTo: "/token",
        });
    } else {
        res.render('index', {
            title: 'Auth0 Webapp sample Nodejs',
            isAuthenticated: req.oidc.isAuthenticated()

        });
    }
});

router.get('/silentrelogin', function (req, res, next) {
    res.oidc.login({
        authorizationParams: {
            max_age: 0,
            redirect_uri: 'http://localhost:4200/callback',
            kc_idp_hint: 'ExternalIDP'
        },
        returnTo: "/token",
    });
});

router.get('/profile', requiresAuth(), function (req, res, next) {
  res.render('profile', {
    userProfile: JSON.stringify(req.oidc.user, null, 2),
    title: 'Profile page'
  });
});

router.get('/token', requiresAuth(), function (req, res, next) {
    res.render('token', {
        idTokenClaims: JSON.stringify(req.oidc.idTokenClaims, null, 2),
        accessToken: req.oidc.accessToken.access_token,
        idToken: req.oidc.idToken,
        refreshToken: req.oidc.refreshToken,
        title: 'Token page'
    });
});

module.exports = router;
