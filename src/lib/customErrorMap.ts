import { z } from "zod";

const customErrorMap: z.ZodErrorMap = (issue, ctx) => {

    switch (issue.code) {
        case z.ZodIssueCode.invalid_type:
            if (issue.received === "undefined" || issue.received === "null") {
                return { message: "This field is required" };
            }
            if (issue.expected === "string") {
                return { message: "Please enter a text" };
            }
            if (issue.expected === "number") {
                return { message: "Please enter a number" };
            }
            return { message: "Invalid value type" };

        case z.ZodIssueCode.too_small:
            if (issue.type === "string") {
                return { message: `Minimun ${issue.minimum} characters required` }
            }
            if (issue.type === "number") {
                return { message: `Number must be greater than or equal to ${issue.minimum}` }
            }
            return { message: "Value is too small" };

        case z.ZodIssueCode.too_big:
            if (issue.type === "string") {
                return { message: `Maximum ${issue.maximum} characters required` }
            }
            if (issue.type === "number") {
                return { message: `Number must be less than or equal to ${issue.maximum}` }
            }

            return { message: "Value is too big" }

        case z.ZodIssueCode.invalid_string:
            if (issue.validation === "email") {
                return { message: "Please enter a valid email address" }
            }
            if (issue.validation === "url") {
                return { message: "Please enter a valid URL" }
            }
            return { message: "Invalid text format" }

        case z.ZodIssueCode.custom:
            return { message: issue.message || "Invalid value" }

        default:
            return { message: ctx.defaultError }
    }
}


export { customErrorMap }





// To read

// import { z, ZodErrorMap, ZodIssueCode } from "zod";

// export const customErrorMap: ZodErrorMap = (issue, ctx) => {
//   switch (issue.code) {
//     case ZodIssueCode.invalid_type: {
//       if (issue.received === "undefined" || issue.received === "null") {
//         return { message: "This field is required" };
//       }
//       return { message: "Invalid value type" };
//     }

//     case ZodIssueCode.too_small: {
//       if (issue.type === "string") {
//         return { message: `Minimum ${issue.minimum} characters required` };
//       }
//       if (issue.type === "number") {
//         return {
//           message: issue.inclusive
//             ? `Number must be ≥ ${issue.minimum}`
//             : `Number must be > ${issue.minimum}`,
//         };
//       }
//       if (issue.type === "array") {
//         return { message: `Select at least ${issue.minimum} item(s)` };
//       }
//       return { message: "Value is too small" };
//     }

//     case ZodIssueCode.too_big: {
//       if (issue.type === "string") {
//         return { message: `Maximum ${issue.maximum} characters allowed` };
//       }
//       if (issue.type === "number") {
//         return {
//           message: issue.inclusive
//             ? `Number must be ≤ ${issue.maximum}`
//             : `Number must be < ${issue.maximum}`,
//         };
//       }
//       if (issue.type === "array") {
//         return { message: `Select at most ${issue.maximum} item(s)` };
//       }
//       return { message: "Value is too big" };
//     }

//     case ZodIssueCode.invalid_string: {
//       switch (issue.validation) {
//         case "email": return { message: "Please enter a valid email address" };
//         case "url": return { message: "Please enter a valid URL" };
//         case "uuid": return { message: "Please enter a valid UUID" };
//         case "datetime": return { message: "Please enter a valid date/time" };
//         case "regex": return { message: "Invalid format" };
//         default: return { message: "Invalid text format" };
//       }
//     }

//     case ZodIssueCode.invalid_enum_value:
//       return { message: "Please select a valid option" };

//     case ZodIssueCode.not_multiple_of:
//       return { message: `Number must be a multiple of ${issue.multipleOf}` };

//     case ZodIssueCode.invalid_date:
//       return { message: "Invalid date" };

//     case ZodIssueCode.custom:
//       return { message: issue.message ?? "Invalid value" };

//     default:
//       return { message: ctx.defaultError };
//   }
// };
