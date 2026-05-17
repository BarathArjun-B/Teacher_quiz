import { validateExternalLink } from "../services/linkService.js";

export async function validateLink(req, res) {
  const result = await validateExternalLink(req.body.url);
  res.status(result?.status === "invalid" ? 422 : 200).json(result);
}
