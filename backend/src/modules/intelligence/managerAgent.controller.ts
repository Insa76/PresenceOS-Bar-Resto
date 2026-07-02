import {
  generateManagerBrief,
} from "./managerAgent.service.js";

export async function getManagerBrief(
  req: any,
  res: any
) {

  const brief =
    await generateManagerBrief();

  res.json(brief);

}