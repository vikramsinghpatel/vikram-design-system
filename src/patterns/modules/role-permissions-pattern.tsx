import { useState } from "react";
import { Badge, Button } from "../../components/ui";
import { type ManagedRole, permissionGroups, allPermissionIds, initialManagedRoles } from "../support";

export function RolePermissionsPattern() {
  const [roles, setRoles] = useState(initialManagedRoles);
  const [selectedId, setSelectedId] = useState("editor");
  const [draftPermissions, setDraftPermissions] = useState<string[]>(initialManagedRoles[2].permissions);
  const [newRoleName, setNewRoleName] = useState("");
  const [message, setMessage] = useState("");
  const selectedRole = roles.find((role) => role.id === selectedId) ?? roles[0];
  const isLocked = !selectedRole || selectedRole.id === "owner";
  const selectRole = (role: ManagedRole) => {
    setSelectedId(role.id);
    setDraftPermissions(role.permissions);
    setMessage("");
  };
  const togglePermission = (permissionId: string, checked: boolean) => {
    setDraftPermissions((current) => checked ? [...current, permissionId] : current.filter((id) => id !== permissionId));
    setMessage("");
  };
  const savePermissions = () => {
    if (!selectedRole || isLocked) return;
    setRoles((current) => current.map((role) => role.id === selectedId ? { ...role, permissions: draftPermissions } : role));
    setMessage(`Permissions saved for ${selectedRole.name}.`);
  };
  const createRole = () => {
    const name = newRoleName.trim();
    if (!name || roles.some((role) => role.name.toLowerCase() === name.toLowerCase())) {
      setMessage(name ? "A role with this name already exists." : "Enter a role name.");
      return;
    }
    const role = { id: `custom-${Date.now()}`, name, description: "Custom role. Configure access for this team.", permissions: ["workspace.view"], system: false };
    setRoles((current) => [...current, role]);
    setSelectedId(role.id);
    setDraftPermissions(role.permissions);
    setNewRoleName("");
    setMessage(`${name} role created. Configure permissions and save.`);
  };
  const deleteRole = () => {
    if (!selectedRole || selectedRole.system) return;
    const nextRoles = roles.filter((role) => role.id !== selectedId);
    setRoles(nextRoles);
    setSelectedId("editor");
    setDraftPermissions(nextRoles.find((role) => role.id === "editor")?.permissions ?? []);
    setMessage(`${selectedRole.name} role removed from this demo.`);
  };

  if (!selectedRole) return null;
  return <div className="space-y-4">
    <div className="grid gap-4 md:grid-cols-[minmax(170px,0.75fr)_minmax(0,1.6fr)]">
      <section aria-label="Roles" className="space-y-3">
        <div className="flex items-center justify-between gap-2"><h3 className="text-xs font-semibold">Roles <span className="font-normal text-foreground-tertiary">({roles.length})</span></h3></div>
        <ul className="space-y-1">
          {roles.map((role) => <li key={role.id}><button type="button" aria-pressed={role.id === selectedId} onClick={() => selectRole(role)} className={`flex w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-left text-xs focus-visible:outline-2 focus-visible:outline-focus ${role.id === selectedId ? "bg-surface-muted font-semibold text-foreground" : "text-foreground-secondary hover:bg-surface-muted"}`}><span className="truncate">{role.name}</span>{role.system && <span className="text-[9px] font-normal text-foreground-tertiary">Default</span>}</button></li>)}
        </ul>
        <div className="space-y-2 border-t border-border pt-3">
          <label className="block text-[11px] font-medium" htmlFor="new-role-name">Create a role</label>
          <input id="new-role-name" value={newRoleName} onChange={(event) => setNewRoleName(event.target.value)} placeholder="e.g. Billing manager" className="h-9 w-full rounded-md border border-border bg-surface px-3 text-xs focus-visible:outline-2 focus-visible:outline-focus" />
          <Button size="sm" variant="outline" className="w-full" onClick={createRole}>Add role</Button>
        </div>
      </section>
      <section aria-label={`${selectedRole.name} permissions`} className="min-w-0 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div><div className="flex items-center gap-2"><h3 className="text-xs font-semibold">{selectedRole.name}</h3>{selectedRole.system && <Badge>Default role</Badge>}</div><p className="mt-1 text-[11px] text-foreground-secondary">{selectedRole.description}</p></div>
          <Badge tone="info">{draftPermissions.length} of {allPermissionIds.length} enabled</Badge>
        </div>
        {permissionGroups.map((group) => <fieldset key={group.label} disabled={isLocked} className="rounded-lg border border-border">
          <legend className="px-2 text-[11px] font-semibold">{group.label}</legend>
          <div className="divide-y divide-border px-3">
            {group.items.map((permission) => <label key={permission.id} className="flex cursor-pointer items-center justify-between gap-3 py-2.5 text-xs">
              <span>{permission.label}</span>
              <input type="checkbox" aria-label={permission.label} checked={draftPermissions.includes(permission.id)} disabled={isLocked} onChange={(event) => togglePermission(permission.id, event.currentTarget.checked)} className="size-4 shrink-0 accent-primary" />
            </label>)}
          </div>
        </fieldset>)}
        <div className="flex flex-wrap items-center justify-between gap-2">
          {selectedRole.system ? <p className="text-[10px] text-foreground-tertiary">Default roles are protected in this demo.</p> : <Button size="sm" variant="outline" onClick={deleteRole}>Delete role</Button>}
          <Button size="sm" onClick={savePermissions} disabled={isLocked}>Save permissions</Button>
        </div>
      </section>
    </div>
    {message && <p role="status" className="rounded-md bg-surface-muted p-3 text-xs text-foreground-secondary">{message}</p>}
    <p className="text-[10px] text-foreground-tertiary">Demo only: role and permission changes stay in local component state. No users, APIs or production access rules are changed.</p>
  </div>;
}
