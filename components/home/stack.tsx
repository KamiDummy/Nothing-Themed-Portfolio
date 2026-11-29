import Express from "@/components/icons/express";
import FastApi from "@/components/icons/fastapi";
import Mongo from "@/components/icons/mongo";
import NextJs from "@/components/icons/nextjs";
import Postgres from "@/components/icons/postgres";
import ReactIcon from "@/components/icons/react";
import Tailwind from "@/components/icons/tailwind";
import TypeScript from "@/components/icons/typescript";
import StackBox from "@/components/home/stack-box";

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
