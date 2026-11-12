import Express from "./icons/express";
import FastApi from "./icons/fastapi";
import Mongo from "./icons/mongo";
import NextJs from "./icons/nextjs";
import Postgres from "./icons/postgres";
import ReactIcon from "./icons/react";
import Tailwind from "./icons/tailwind";
import TypeScript from "./icons/typescript";
import StackBox from "./stack-box";

export default function Stack() {
  return (
    <div className="grid grid-cols-4 gap-4 lg:mr-50">
      <StackBox icon={FastApi} stack={"fastapi"} />
      <StackBox icon={Express} stack={"express"} />
      <StackBox icon={NextJs} stack={"nextjs"} />
      <StackBox icon={Postgres} stack={"postgres"} />
      <StackBox icon={Mongo} stack={"mongo"} />
      <StackBox icon={Tailwind} stack={"tailwind"} />
      <StackBox icon={TypeScript} stack={"typescript"} />
      <StackBox icon={ReactIcon} stack={"react"} />
    </div>
  );
}
