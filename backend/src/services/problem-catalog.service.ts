import axios from "axios";
import { Prisma } from "@prisma/client";
import prisma from "../lib/prisma";
import { CFApiResponse, CFProblem, CFProblemset } from "../types/codeforces.types";

const CF_BASE_URL = "https://codeforces.com/api";
const REQUEST_TIMEOUT_MS = 20000;

export class ProblemCatalogError extends Error{
    constructor(message: string, public readonly statusCode: number = 503){
        super(message);
        this.name = "ProblemCatalogError";
        this.statusCode = statusCode;
    }
}

function getExternalId(problem: CFProblem): string | null{
    if(!Number.isInteger(problem.contestId) || !problem.index?.trim()){
        return null;
    }

    return `${problem.contestId}${problem.index}`;
}

function getProblemURL(problem: CFProblem): string | null {
    if(!problem.contestId || !problem.index?.trim()){
        return null;
    }

    return `https://codeforces.com/contest/${problem.contestId}/problem/${problem.index}`;
}

async function fetchProblemSet(): Promise<CFProblemset>{
    try{
        const {data} = await axios.get<CFApiResponse<CFProblemset>>(
            `${CF_BASE_URL}/problemset.problems`,
            {
                timeout: REQUEST_TIMEOUT_MS,
            }
        );

        if(data.status !== 'OK' || !data.result){
            throw new ProblemCatalogError(
                data.comment ?? "Invalid response from codeforces Api."
            );
        }

        return data.result;
    }catch(error: unknown){
        if(error instanceof ProblemCatalogError){
            throw error;
        }

        throw new ProblemCatalogError(
            "Failed to fetch codeforces problem catalog."
        );
    }
}