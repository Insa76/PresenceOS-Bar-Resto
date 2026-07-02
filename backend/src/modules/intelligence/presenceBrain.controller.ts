import {
  getPresenceBrain,
} from "./presenceBrain.service.js";

export async function getBrain(
  req: any,
  res: any
) {

  const brain =
    await getPresenceBrain();

  res.json(brain);

}