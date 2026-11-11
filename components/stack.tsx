import StackBox from "./stack-box";

export default function Stack(stack) {
  return (
    <div className="grid grid-cols-4 gap-4">
      <StackBox stack={"fastapi"} />
      <StackBox stack={"express"} />
      <StackBox stack={"nextjs"} />
      <StackBox stack={"postgres"} />
      <StackBox stack={"mongo"} />
      <StackBox stack={"tailwind"} />
      <StackBox stack={"typescript"} />
      <StackBox stack={"React"} />
    </div>
  );
}
