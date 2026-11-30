import type { ReactNode } from 'react';
import { Avatar, Badge, DescriptionList } from './data.js';
import { Alert } from './feedback.js';
import { Card, Stack } from './layout.js';
import { Menu, MenuItem } from './navigation.js';

export type AccountMenuProps = {
  /** Display name shown in the trigger and panel header. */
  name: string;
  /** Optional email shown under the name. */
  email?: string;
  /** Optional avatar image. */
  avatarSrc?: string;
  /** Accessible name for the trigger. */
  triggerLabel: string;
  /** Account settings action. */
  accountLabel: string;
  onAccount: () => void;
  /** Optional provider action, for example opening the identity provider. */
  providerLabel?: string;
  onProvider?: () => void;
  providerDisabled?: boolean;
  /** Sign-out action. */
  signOutLabel: string;
  onSignOut: () => void;
  /** Extra menu items rendered before sign-out. */
  children?: ReactNode;
};

/**
 * Account trigger and menu for a product header. All copy is supplied by the
 * consumer; the component only provides the accessible structure.
 */
export function AccountMenu({
  name,
  email,
  avatarSrc,
  triggerLabel,
  accountLabel,
  onAccount,
  providerLabel,
  onProvider,
  providerDisabled = false,
  signOutLabel,
  onSignOut,
  children,
}: AccountMenuProps) {
  return (
    <Menu
      align="end"
      triggerLabel={triggerLabel}
      label={
        <span className="neo-account-menu__trigger">
          <Avatar name={name} src={avatarSrc} size="sm" />
          <span className="neo-account-menu__text">
            <strong>{name}</strong>
            {email ? <small>{email}</small> : null}
          </span>
        </span>
      }
    >
      <div className="neo-account-menu__header">
        <strong>{name}</strong>
        {email ? <span>{email}</span> : null}
      </div>
      <MenuItem onSelect={onAccount}>{accountLabel}</MenuItem>
      {providerLabel ? (
        <MenuItem
          disabled={providerDisabled}
          onSelect={onProvider}
        >
          {providerLabel}
        </MenuItem>
      ) : null}
      {children}
      <MenuItem danger onSelect={onSignOut}>
        {signOutLabel}
      </MenuItem>
    </Menu>
  );
}

export type ProfileSummaryProps = {
  /** Term/description pairs for the identity card. */
  details: Array<{ term: ReactNode; description: ReactNode }>;
  /** Heading for the permissions card. */
  permissionsLabel: string;
  /** Permission keys or labels. */
  permissions: string[];
  /** Shown when `permissions` is empty. */
  permissionsEmptyLabel?: string;
  /** Optional notice below the permissions, for example where to manage them. */
  notice?: ReactNode;
};

/**
 * Read-only account/project summary: details grid plus permission badges and an
 * optional notice. Product copy and actions stay in the consumer.
 */
export function ProfileSummary({
  details,
  permissionsLabel,
  permissions,
  permissionsEmptyLabel = '—',
  notice,
}: ProfileSummaryProps) {
  return (
    <Stack gap={4}>
      <Card>
        <DescriptionList items={details} />
      </Card>
      <Card>
        <Stack gap={3}>
          <h2 className="neo-profile-summary__heading">{permissionsLabel}</h2>
          <div className="neo-profile-summary__permissions">
            {permissions.length > 0 ? (
              permissions.map((permission) => (
                <Badge key={permission} tone="info">
                  {permission}
                </Badge>
              ))
            ) : (
              <span className="neo-profile-summary__empty">{permissionsEmptyLabel}</span>
            )}
          </div>
          {notice ? <Alert tone="info">{notice}</Alert> : null}
        </Stack>
      </Card>
    </Stack>
  );
}
