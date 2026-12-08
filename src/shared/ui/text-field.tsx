import { useId, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react';
import { FIELD_CLASS, INPUT_CLASS } from './control-class';
import { TEXT_ROLE } from './text-class';
import { useScrollbar } from './use-scrollbar';

interface FormFieldProps {
  htmlFor: string;
  label: string;
  children: ReactNode;
}

/** Keeps label association and field spacing consistent across controls. */
export function FormField({ htmlFor, label, children }: FormFieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className={`block ${TEXT_ROLE.label}`}>{label}</label>
      {children}
    </div>
  );
}

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> {
  label: string;
}

export function TextField({ label, id: suppliedId, ...inputProps }: TextFieldProps) {
  const generatedId = useId();
  const id = suppliedId ?? generatedId;
  return (
    <FormField htmlFor={id} label={label}>
      <input id={id} className={INPUT_CLASS} {...inputProps} />
    </FormField>
  );
}

interface TextAreaFieldProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className' | 'onScroll'> {
  label: string;
}

export function TextAreaField({ label, id: suppliedId, ...textAreaProps }: TextAreaFieldProps) {
  const generatedId = useId();
  const id = suppliedId ?? generatedId;
  const scrollbar = useScrollbar();
  return (
    <FormField htmlFor={id} label={label}>
      <textarea
        {...scrollbar}
        id={id}
        className={`${FIELD_CLASS} scrollbar-subtle resize-none px-3 py-2 leading-relaxed`}
        {...textAreaProps}
      />
    </FormField>
  );
}
