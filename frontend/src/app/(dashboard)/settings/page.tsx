"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import { CheckboxField } from "@/components/form/checkbox-field";
import { ComboboxField } from "@/components/form/combobox-field";
import { FormActions } from "@/components/form/form-actions";
import { SelectField } from "@/components/form/select-field";
import { SwitchField } from "@/components/form/switch-field";
import { TextField } from "@/components/form/text-field";
import { TextareaField } from "@/components/form/textarea-field";
import { toast } from "@/lib/toast";

const settingsSchema = z.object({
  displayName: z.string().min(1, "이름을 입력하세요"),
  role: z.string().min(1, "역할을 선택하세요"),
  team: z.string().min(1, "팀을 선택하세요"),
  bio: z.string().optional(),
  emailNotifications: z.boolean(),
  agreeToTerms: z.boolean().refine((v) => v, "약관에 동의해야 합니다"),
});

type SettingsForm = z.infer<typeof settingsSchema>;

const roleOptions = [
  { value: "admin", label: "관리자" },
  { value: "member", label: "일반 사용자" },
];

const teamOptions = [
  { value: "data", label: "데이터팀" },
  { value: "platform", label: "플랫폼팀" },
  { value: "ops", label: "운영팀" },
];

export default function SettingsPage() {
  const { control, handleSubmit, formState } = useForm<SettingsForm>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      displayName: "",
      role: "",
      team: "",
      bio: "",
      emailNotifications: true,
      agreeToTerms: false,
    },
  });

  const onSubmit = handleSubmit(() => {
    toast.success("설정이 저장되었습니다");
  });

  return (
    <main className="flex flex-1 flex-col gap-6 p-8">
      <div>
        <h1 className="text-2xl font-semibold">환경설정</h1>
        <p className="text-muted-foreground">
          form/* 어댑터 컴포넌트 사용 예시 (react-hook-form + zod)
        </p>
      </div>

      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle>계정 설정</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit}>
            <FieldGroup>
              <TextField control={control} name="displayName" label="이름" placeholder="홍길동" />
              <SelectField
                control={control}
                name="role"
                label="역할"
                placeholder="역할 선택"
                options={roleOptions}
              />
              <ComboboxField
                control={control}
                name="team"
                label="소속 팀"
                placeholder="팀 검색"
                options={teamOptions}
              />
              <TextareaField control={control} name="bio" label="소개" placeholder="선택 입력" />
              <SwitchField
                control={control}
                name="emailNotifications"
                label="이메일 알림 받기"
              />
              <CheckboxField
                control={control}
                name="agreeToTerms"
                label="이용 약관에 동의합니다"
              />
              <FormActions isSubmitting={formState.isSubmitting} />
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
