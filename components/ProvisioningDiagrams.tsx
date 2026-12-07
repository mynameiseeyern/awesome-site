// Provisioning portal diagrams. They render as plates (see app/plates.css), so they're
// white on the case study's plate colour and need no tints of their own.

/* Who sees what: groups get roles, roles are limited to locations. From the Groups & locations doc. */
const grants: { group: string; role: string; where: string[] }[] = [
  { group: "Sydney CC managers", role: "Clarion Viewer", where: ["Sydney"] },
  { group: "APAC operations leads", role: "Clarion Viewer", where: ["Sydney", "Melbourne", "Auckland"] },
  { group: "Contact centre leadership", role: "Clarion Viewer", where: ["All locations"] },
];

export function AccessModel() {
  return (
    <figure className="dg plate">
      <div className="plate-top" aria-hidden="true" />
      <div className="dg-head">
        <h3>Who sees what: a group, a role, some locations</h3>
      </div>
      <div className="dg-scroll">
        <div className="am" role="table" aria-label="Groups, the role they give, and the locations it covers">
          <div className="am-row am-h" role="row">
            <span role="columnheader">Group</span>
            <span role="columnheader">Role</span>
            <span role="columnheader">Limited to</span>
          </div>
          {grants.map((g) => (
            <div className="am-row" role="row" key={g.group}>
              <span role="cell" className="am-group">{g.group}</span>
              <span role="cell" className="am-role">{g.role}</span>
              <span role="cell" className="am-where">
                {g.where.map((w) => (
                  <i key={w} className={w === "All locations" ? "all" : undefined}>{w}</i>
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>
      <p className="dg-foot">
        <b>No deny rules.</b> Someone in two groups gets everything both allow. A head of APAC sees three sites because their group lists three, not because of where they sit in an org chart.
      </p>
      <figcaption>The worked example from the groups and locations doc. Roles are IR&apos;s, groups and locations are the customer&apos;s.</figcaption>
    </figure>
  );
}

export const provisioningDiagrams = { access: AccessModel };
