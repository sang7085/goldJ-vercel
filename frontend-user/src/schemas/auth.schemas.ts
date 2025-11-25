import { z } from 'zod';

export const SignInSchema = z.object({
  id: z.string().min(1, '아이디를 입력해주세요.').max(32),
  pwd: z.string().min(1, '비밀번호를 입력해주세요.').min(8).max(32),
  // .refine(validatePasswordComplexity, {
  //   message: '영문, 숫자, 특수문자 중 2가지 이상 포함해주세요.',
  // }),
});

export const SignUpSchema = z
  .object({
    id: z.string().min(1, '아이디를 입력해주세요.').max(32),
    pwd: z
      .string()
      .min(1, '비밀번호를 입력해주세요.')
      .min(8, '비밀번호가 너무 짧아요.')
      .max(32, '비밀번호가 너무 길어요.')
      .refine(validatePasswordComplexity, {
        message: '영문 대/소문자, 숫자, 특수문자를 모두 포함해주세요.',
      }),
    confirmPwd: z.string(),
    name: z.string().min(2, '이름은 최소 2자 이상 입력해주세요.'),
    hp: z
      .string()
      .min(1, '휴대폰 번호를 입력해주세요.')
      // .regex(/^[0-9]+$/, '숫자만 입력해주세요'),
      .regex(/^01([0|1|6|7|8|9])[0-9]{3,4}[0-9]{4}$/, '올바른 휴대폰 번호 형식이 아닙니다'),
    email: z
      .string()
      .min(1, '이메일을 입력해주세요.')
      .email({ message: '올바른 이메일 형식이 아닙니다.' }),
    privacy: z
      .boolean()
      .refine((val) => val === true, { message: '개인정보처리방침에 동의해주세요.' }),
    terms: z.boolean().refine((val) => val === true, { message: '이용약관에 동의해주세요.' }),
  })
  .refine((data) => data.pwd === data.confirmPwd, {
    message: '비밀번호가 일치하지 않습니다.',
    path: ['confirmPwd'],
  });

export type SignInFormType = z.infer<typeof SignInSchema>;
export type SignUpFormType = z.infer<typeof SignUpSchema>;

function validatePasswordComplexity(pwd: string) {
  // const hasLetter = /[a-zA-Z]/.test(pwd); // 영문
  const hasLowercase = /[a-z]/.test(pwd);
  const hasUppercase = /[A-Z]/.test(pwd);
  const hasNumber = /[0-9]/.test(pwd); // 숫자
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>_\-+=\[\]\\\/`~]/.test(pwd); // 특수문자

  // const count = [hasLetter, hasNumber, hasSpecial].filter(Boolean).length;
  // return count >= 2;

  return hasLowercase && hasUppercase && hasNumber && hasSpecial;
}
