import React, { type ComponentProps, type ComponentType, type ReactNode } from 'react';

type Props<
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- dada
  TTrue extends ComponentType<any>,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- dada
  TFalse extends ComponentType<any>,
> = {
  flag: boolean;
  newComponent: TTrue;
  legacyComponent: TFalse;
  newProps: ComponentProps<TTrue> & { className?: string };
  legacyProps: ComponentProps<TFalse>;
  children?: ReactNode;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- dada
export const Adapter = <TTrue extends ComponentType<any>,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- dada
  TFalse extends ComponentType<any>,
>({
  flag, newComponent, legacyComponent, newProps, legacyProps,
}: Props<TTrue, TFalse>): ReactNode => {
  if (flag) {
    const Comp = newComponent as React.ElementType;

    return <Comp {...newProps} />;
  }

  const Comp = legacyComponent as React.ElementType;

  return <Comp {...legacyProps as TFalse} />;
};
