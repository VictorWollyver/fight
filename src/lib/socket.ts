import { io } from "socket.io-client";
import { getSocketUrl } from "./env";

const socket = io(getSocketUrl());

export default socket;
