import { registerDecorator, ValidationOptions, ValidationArguments } from 'class-validator';

export function IsCPF(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isCPF',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      validator: {
        validate(value: any, _args: ValidationArguments) {
          if (typeof value !== 'string') return false;
          const cpf = value.replace(/[^\d]+/g, '');
          if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;

          let soma = 0;
          for (let i = 0; i < 9; i++) soma += parseInt(cpf.charAt(i)) * (10 - i);
          let resto = (soma * 10) % 11;
          if (resto === 10 || resto === 11) resto = 0;
          if (resto !== parseInt(cpf.charAt(9))) return false;

          soma = 0;
          for (let i = 0; i < 10; i++) soma += parseInt(cpf.charAt(i)) * (11 - i);
          resto = (soma * 10) % 11;
          if (resto === 10 || resto === 11) resto = 0;
          return resto === parseInt(cpf.charAt(10));
        },
        defaultMessage(_args: ValidationArguments) {
          return 'CPF inválido';
        },
      },
    });
  };
}
