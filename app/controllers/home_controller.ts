import { HttpContext } from "@adonisjs/core/http";

export default class HomeController {
  public async show({inertia}: HttpContext) {

    return inertia.render(
      "home",
      {
        greeting: "Hello, world!",
      });
  }
}
