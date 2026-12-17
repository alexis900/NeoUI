import { useState } from 'react';
import {
  AccountMenu,
  Alert,
  AppShell,
  Badge,
  Brand,
  Breadcrumb,
  Button,
  Card,
  Checkbox,
  DataTable,
  DescriptionList,
  Dialog,
  EmptyState,
  Fieldset,
  FormActions,
  Grid,
  Header,
  PageHeader,
  Pagination,
  PasswordField,
  ProfileSummary,
  Progress,
  RadioGroup,
  ReleaseNotes,
  SearchField,
  SelectField,
  Sidebar,
  SignInButton,
  SidebarGroup,
  SidebarItem,
  SkipLink,
  Stack,
  Switch,
  Table,
  Tabs,
  Tag,
  TextAreaField,
  TextField,
  ToastProvider,
  Tooltip,
  useToast,
} from '../packages/react/src/index.js';
import { reference } from './reference.js';

type Member = { id: string; name: string; role: string; status: string };

const members: Member[] = [
  { id: '1', name: 'Ada Lovelace', role: 'Owner', status: 'Active' },
  { id: '2', name: 'Grace Hopper', role: 'Admin', status: 'Active' },
  { id: '3', name: 'Alan Turing', role: 'Member', status: 'Invited' },
];

function NotifyButton() {
  const { notify } = useToast();
  return (
    <Button
      variant="secondary"
      onClick={() =>
        notify({ title: 'Member invited', description: 'The invitation expires in 7 days.', tone: 'success' })
      }
    >
      Show notification
    </Button>
  );
}

export function Catalog() {
  const [tab, setTab] = useState('general');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <ToastProvider regionLabel="Notifications" closeLabel="Dismiss notification">
      <SkipLink>Skip to content</SkipLink>
      <AppShell
        openNavigationLabel="Open navigation"
        closeNavigationLabel="Close navigation"
        header={
          <Header
            breadcrumb={
              <Breadcrumb
                label="Breadcrumb"
                items={[{ label: 'Organizations', href: '#orgs' }, { label: 'Acme' }]}
              />
            }
            search={<SearchField label="Search" placeholder="Search members" />}
            user={
              <AccountMenu
                name="Ada Lovelace"
                email="ada@acme.test"
                triggerLabel="Account menu"
                accountLabel="Account settings"
                onAccount={() => setDialogOpen(true)}
                providerLabel="Open identity provider"
                onProvider={() => {}}
                signOutLabel="Sign out"
                onSignOut={() => {}}
              />
            }
          >
            <Brand name="NeoUI" tagline="Shared interface system" />
          </Header>
        }
        sidebar={
          <Sidebar label="Primary" footer={<Tag>NeoID 0.1</Tag>}>
            <SidebarGroup label="Organization">
              <SidebarItem href="#dashboard">Dashboard</SidebarItem>
              <SidebarItem href="#members" active>
                Members
              </SidebarItem>
              <SidebarItem href="#groups" badge={<Badge tone="accent">4</Badge>}>
                Groups
              </SidebarItem>
              <SidebarItem href="#roles">Roles</SidebarItem>
            </SidebarGroup>
            <SidebarGroup label="Platform">
              <SidebarItem href="#applications">Applications</SidebarItem>
              <SidebarItem href="#audit">Audit log</SidebarItem>
            </SidebarGroup>
          </Sidebar>
        }
        status={<span>Signed in as ada@acme.test</span>}
      >
        <PageHeader
          title="Members"
          description="People with access to this organization."
          actions={
            <>
              <Button variant="secondary">Export</Button>
              <Button onClick={() => setDialogOpen(true)}>Invite member</Button>
            </>
          }
        />

        <Stack gap={6}>
          <Alert tone="info" title="Invitations expire">
            Pending invitations expire after seven days.
          </Alert>

          <Grid columns={2}>
            <Card>
              <DescriptionList
                items={[
                  { term: 'Plan', description: 'Community' },
                  { term: 'Seats', description: '12 of 25 used' },
                  { term: 'Owner', description: 'Ada Lovelace' },
                ]}
              />
            </Card>
            <Card>
              <Stack gap={3}>
                <span>Seat usage</span>
                <Progress value={48} label="Seat usage" />
              </Stack>
            </Card>
          </Grid>

          <ProfileSummary
            details={[
              { term: 'Identity', description: 'Ada Lovelace' },
              { term: 'Email', description: 'ada@acme.test' },
              { term: 'Organization', description: 'Acme' },
            ]}
            permissionsLabel="Permissions"
            permissions={['org.member.read', 'org.app.read']}
            notice="Password and MFA are managed by the identity provider."
          />

          <ReleaseNotes
            title="What changed in 0.2.3"
            markdown={'### Fixed\n- Publication recovery\n- Atomic refresh requests'}
          />

          <Tabs
            label="Sections"
            activeId={tab}
            onChange={setTab}
            items={[
              {
                id: 'general',
                label: 'General',
                content: (
                  <DataTable
                    toolbar={
                      <>
                        <SearchField label="Filter members" placeholder="Filter" />
                        <Badge tone="neutral">3 members</Badge>
                      </>
                    }
                    pagination={
                      <Pagination
                        page={1}
                        pageCount={2}
                        onPageChange={() => {}}
                        previousLabel="Previous"
                        nextLabel="Next"
                        pageLabel={(page, count) => `Page ${page} of ${count}`}
                      />
                    }
                  >
                    <Table
                      rows={members}
                      getRowId={(row) => row.id}
                      caption="Organization members"
                      selectable
                      selectedIds={selected}
                      onSelectionChange={setSelected}
                      columns={[
                        { key: 'name', header: 'Name', sortable: true },
                        { key: 'role', header: 'Role' },
                        {
                          key: 'status',
                          header: 'Status',
                          render: (row) => (
                            <Badge tone={row.status === 'Active' ? 'success' : 'warning'}>{row.status}</Badge>
                          ),
                        },
                      ]}
                    />
                  </DataTable>
                ),
              },
              {
                id: 'settings',
                label: 'Settings',
                content: (
                  <form>
                    <Fieldset legend="Organization details" hint="Only owners can change these values.">
                      <Stack gap={4}>
                        <TextField label="Name" defaultValue="Acme" required hint="Visible to members." />
                        <SelectField label="Region" defaultValue="eu" hint="Data residency.">
                          <option value="eu">European Union</option>
                          <option value="us">United States</option>
                        </SelectField>
                        <TextAreaField label="Description" rows={3} />
                        <RadioGroup
                          legend="Visibility"
                          name="visibility"
                          value="private"
                          options={[
                            { value: 'private', label: 'Private', hint: 'Only invited members.' },
                            { value: 'public', label: 'Public', hint: 'Anyone can request access.' },
                          ]}
                        />
                        <Checkbox label="Require MFA for every member" hint="Recommended." />
                        <Switch label="Enforce session timeout" checked onCheckedChange={() => {}} />
                        <PasswordField
                          label="Recovery password"
                          showLabel="Show"
                          hideLabel="Hide"
                          hint="Stored with Argon2id."
                        />
                        <FormActions>
                          <Button variant="secondary" type="reset">
                            Cancel
                          </Button>
                          <Button type="submit">Save changes</Button>
                        </FormActions>
                      </Stack>
                    </Fieldset>
                  </form>
                ),
              },
            ]}
          />

          <Card>
            <Stack gap={3} direction="row">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="tertiary">Tertiary</Button>
              <Button variant="danger">Delete</Button>
              <Button loading loadingLabel="Saving">
                Save
              </Button>
              <SignInButton label="Sign in with NeoID" onSignIn={() => {}} />
              <Tooltip label="Copies the member ID">
                <Button variant="tertiary">Copy ID</Button>
              </Tooltip>
              <NotifyButton />
            </Stack>
          </Card>

          <EmptyState
            title="No groups yet"
            description="Create a group to assign permissions to several members at once."
            action={<Button>Create group</Button>}
          />

          <Card>
            <Stack gap={4}>
              <div>
                <h2>Component reference</h2>
                <p>
                  Props, keyboard behavior and states for every export. The interactive examples above are the
                  visual contract; this list is the behavioral one.
                </p>
              </div>
              {reference.map((group) => (
                <section key={group.title}>
                  <h3>{group.title}</h3>
                  <Stack gap={2}>
                    {group.entries.map((entry) => (
                      <details key={entry.name}>
                        <summary>{entry.name}</summary>
                        <p>{entry.summary}</p>
                        <DescriptionList
                          items={[
                            { term: 'Props', description: entry.props },
                            { term: 'Keyboard', description: entry.keyboard },
                            { term: 'States', description: entry.states },
                          ]}
                        />
                      </details>
                    ))}
                  </Stack>
                </section>
              ))}
            </Stack>
          </Card>
        </Stack>

        <Dialog
          open={dialogOpen}
          title="Invite member"
          closeLabel="Close dialog"
          onClose={() => setDialogOpen(false)}
          footer={
            <>
              <Button variant="secondary" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button>Send invitation</Button>
            </>
          }
        >
          <TextField label="Email" type="email" required hint="They will receive an invitation link." />
        </Dialog>
      </AppShell>
    </ToastProvider>
  );
}
