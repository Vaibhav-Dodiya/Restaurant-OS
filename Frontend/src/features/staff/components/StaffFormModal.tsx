import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Select } from "@/components/ui/Select";
import { TextField } from "@/components/ui/TextField";

import { useAvailableRoles, useCreateStaff, useUpdateStaff } from "../hooks/useStaff";
import type { StaffMember } from "../types/staff.types";
import {
  combinePhoneValue,
  DEFAULT_COUNTRY_CODE,
  splitPhoneValue,
  staffFormSchema,
  type StaffFormValues,
} from "../validation/staffSchema";

type StaffFormModalProps = {
  open: boolean;
  onClose: () => void;
  staff?: StaffMember | null;
};

export const StaffFormModal = ({ open, onClose, staff }: StaffFormModalProps) => {
  const isEditing = Boolean(staff);
  const createStaff = useCreateStaff();
  const updateStaff = useUpdateStaff();
  const rolesQuery = useAvailableRoles();
  const roles = rolesQuery.data ?? [];

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<StaffFormValues>({
    resolver: zodResolver(staffFormSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      roleId: "",
      countryCode: DEFAULT_COUNTRY_CODE,
      phone: "",
    },
  });

  useEffect(() => {
    if (open) {
      const { countryCode, phone } = splitPhoneValue(staff?.phone);

      reset({
        name: staff?.name ?? "",
        email: staff?.email ?? "",
        password: "",
        roleId: staff?.role.id ?? "",
        countryCode,
        phone,
      });
    }
  }, [open, staff, reset]);

  const onSubmit = handleSubmit(async (values) => {
    if (!isEditing && !values.password) {
      setError("password", { message: "Password is required" });
      return;
    }

    const phone = combinePhoneValue(values.countryCode, values.phone);

    if (isEditing && staff) {
      await updateStaff.mutateAsync({
        id: staff.id,
        input: {
          name: values.name,
          email: values.email,
          roleId: values.roleId,
          phone,
        },
      });
    } else {
      await createStaff.mutateAsync({
        name: values.name,
        email: values.email,
        password: values.password ?? "",
        roleId: values.roleId,
        phone,
      });
    }

    onClose();
  });

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? "Edit staff member" : "Add staff member"}
      description={isEditing ? "Update this employee's details." : "Create a new employee account."}
      size="sm"
    >
      <form onSubmit={(event) => void onSubmit(event)} className="flex flex-col gap-4">
        <TextField
          label="Full name"
          placeholder="Jane Doe"
          error={errors.name?.message}
          {...register("name")}
        />
        <TextField
          label="Email"
          type="email"
          placeholder="jane@restaurant.com"
          error={errors.email?.message}
          {...register("email")}
        />

        {!isEditing && (
          <TextField
            label="Password"
            type="password"
            placeholder="At least 8 characters"
            error={errors.password?.message}
            {...register("password")}
          />
        )}

        <Select label="Role" error={errors.roleId?.message} {...register("roleId")}>
          <option value="" disabled>
            {roles.length === 0 ? "No roles available yet" : "Select a role"}
          </option>
          {roles.map((role) => (
            <option key={role.id} value={role.id}>
              {role.name}
            </option>
          ))}
        </Select>

        <div className="flex gap-3">
          <div className="w-24 shrink-0">
            <TextField
              label="Country code"
              placeholder="+91"
              error={errors.countryCode?.message}
              {...register("countryCode")}
            />
          </div>
          <div className="flex-1">
            <TextField
              label="Phone (optional)"
              placeholder="9876543210"
              inputMode="numeric"
              error={errors.phone?.message}
              {...register("phone")}
            />
          </div>
        </div>

        <div className="mt-2 flex justify-end gap-3">
          <Button
            type="button"
            onClick={onClose}
            className="w-auto border border-border bg-surface px-4 text-text hover:bg-soft-green"
          >
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting} className="w-auto px-4">
            {isEditing ? "Save changes" : "Add staff member"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
