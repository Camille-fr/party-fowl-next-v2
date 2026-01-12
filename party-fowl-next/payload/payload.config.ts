import { buildConfig } from "payload/config";
import Homepage from "./collections/Homepage";
import Menu from "./collections/Menu";
import Location from "./collections/Location";
import Post from "./collections/Post";
import Global from "./collections/Global";

export default buildConfig({
  serverURL: "http://localhost:3000",
  admin: {
    user: {
      email: "admin@partyfowl.com",
      password: "password",
    },
  },
  collections: [Homepage, Menu, Location, Post, Global],
});
