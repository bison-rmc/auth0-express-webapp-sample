# Express OpenID Connect Webapp Sample

This is a fork of the [auth0-express-webapp-sample](https://github.com/auth0-samples/auth0-express-webapp-sample) with changes to demonstrate the use of the *silent relogin* feature using `max_age=0` parameter in the authorization request.

## Running This Sample Locally

### Install the dependencies with npm

```bash
npm ci
```

### Run the sample app:

```bash
npm run start
```

The sample app will be served at `http://localhost:4200`.

### Install and configure Keycloak

* Download the Keycloak distribution from [here](https://www.keycloak.org/downloads).
* Used version for this sample is 26.5.5.
* Start the Keycloak server to be served at `http://localhost:8080`.
* Import the realms:
  * 01-Login/keycloakRealms/ExternalIDP.json
  * 01-Login/keycloakRealms/ProductIDP.json

#### Use docker
* Build image `docker build . -t mykeycloak -f Containerfile`
* Run container
  ```
  docker run -it --rm --name mykeycloak -p 8080:8080 -p 9000:9000 \
    -e KC_BOOTSTRAP_ADMIN_USERNAME=admin -e KC_BOOTSTRAP_ADMIN_PASSWORD=admin \
    -v //<path>/01-Login/keycloakRealms//://opt/keycloak/data/import \
    mykeycloak \
    start-dev --import-realm
  ```
  Replace `//<path>/01-Login/keycloakRealms/` with the absolute path to the realms to import.

### Silent relogin use case

* Open http://localhost:4200
* Click on the login link
* Login with the user `john.doe/john.doe` to "ExternalIDP" realm
* Check http://localhost:4200/token:
  * `idTokenClaims` for `custom-user-attribute-external-idp` should be `custom user attribute from ExternalIDP`
* Login to keycloak console (default user: `admin/admin`)
  * http://localhost:8080/admin/master/console/#/ExternalIDP/users/b01eb2f6-cc4a-401f-9c90-eaf7c5e79183/settings
  * change user property`custom-user-attribute-external-idp` to `new custom user attribute from ExternalIDP updated with silent relogin`
  * save changes
* Click `Silent Relogin` and check that the `custom-user-attribute-external-idp` is updated to `new custom user attribute from ExternalIDP updated with silent relogin`

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for more info.
