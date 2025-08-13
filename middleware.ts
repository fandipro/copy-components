import Middleware from "./middleware/middleware";

const middleware = new Middleware()

export default middleware.chain([
    middleware.redirectToMain,
])