import { Controller, Get, Req, UseGuards } from "@nestjs/common";
import { AuthGuard } from "src/auth/auth.guard";
import { matchService } from "./match.service";

@Controller('match')
export class matchController {
	constructor(private readonly matchService: matchService) {}

	@Get('myHistory')
	@UseGuards(AuthGuard)
	async getHistory(@Req() req: Request) {
		return this.matchService.getHistory(Number(req['user'].id));
	}
}
