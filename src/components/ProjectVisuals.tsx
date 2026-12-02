import { useState } from 'react';
import {
  Check,
  Cpu,
  FileCheck2,
  FileText,
  FolderArchive,
  GitBranch,
  Layers,
  MessageSquare,
  Send,
  ShieldCheck,
  Users,
  Workflow,
} from 'lucide-react';

/* ==========================================================================
   PROJECT 01 — WHATSAPP MARKETING PLATFORM DASHBOARD VISUAL
   ========================================================================== */
export function WhatsAppPlatformVisual() {
  const [view, setView] = useState<'campaigns' | 'templates' | 'audiences'>('campaigns');

  return (
    <div className="overflow-hidden rounded-sm border border-[#8F7800]/40 bg-[#080808]">
      {/* Window Top Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8F7800]/28 bg-[#0C0C0C] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <MessageSquare className="h-3.5 w-3.5 text-[#FFD600]" aria-hidden="true" />
          <span className="font-mono text-[11px] tracking-[0.12em] text-[#FFFFFF] uppercase">
            WhatsApp Cloud Console
          </span>
        </div>

        {/* Interactive Console View Switcher */}
        <div
          role="tablist"
          aria-label="WhatsApp Marketing Platform views"
          className="flex items-center gap-1 rounded-sm border border-[#8F7800]/30 bg-[#050505] p-0.5"
        >
          {(
            [
              { id: 'campaigns', label: 'Campaigns' },
              { id: 'templates', label: 'Templates' },
              { id: 'audiences', label: 'Opt-In / Groups' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={view === tab.id}
              onClick={() => setView(tab.id)}
              className={`cursor-pointer rounded-sm px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] uppercase whitespace-nowrap transition-colors duration-150 ${
                view === tab.id
                  ? 'bg-[#FFD600] font-semibold text-[#050505]'
                  : 'text-[#A0A0A0] hover:text-[#FFFFFF]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Console Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Navigation Column (Desktop) */}
        <div className="hidden border-r border-[#8F7800]/22 bg-[#060606] p-4 lg:col-span-3 lg:block">
          <p className="font-mono text-[10px] tracking-[0.16em] text-[#555555] uppercase">
            Modules
          </p>
          <ul className="mt-3 space-y-1 text-xs">
            {[
              { id: 'campaigns' as const, label: 'Campaign Dispatch', icon: Send },
              { id: 'templates' as const, label: 'Template Library', icon: FileText },
              { id: 'audiences' as const, label: 'Contact Grouping', icon: Users },
            ].map((item) => {
              const Icon = item.icon;
              const active = view === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setView(item.id)}
                    className={`flex w-full cursor-pointer items-center gap-2.5 rounded-sm px-2.5 py-2 text-left transition-colors duration-150 ${
                      active
                        ? 'border border-[#8F7800]/45 bg-[#12110A] text-[#FFFFFF]'
                        : 'text-[#A0A0A0] hover:bg-[#0D0D0D] hover:text-[#FFFFFF]'
                    }`}
                  >
                    <Icon
                      className={`h-3.5 w-3.5 ${active ? 'text-[#FFD600]' : 'text-[#555555]'}`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 border-t border-[#8F7800]/22 pt-4">
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#555555] uppercase">
              Cloud API Layer
            </p>
            <p className="mt-2 font-mono text-[11px] leading-[1.6] text-[#A0A0A0]">
              Graph Endpoint
              <br />
              <span className="text-[#FFD600]">/v21.0/messages</span>
            </p>
            <p className="mt-3 font-mono text-[10px] text-[#555555]">
              Webhook consent filter active
            </p>
          </div>
        </div>

        {/* Main Workspace Canvas */}
        <div className="p-4 sm:p-6 lg:col-span-9">
          {view === 'campaigns' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#8F7800]/22 pb-3.5">
                <div>
                  <p className="font-display text-sm font-medium text-[#FFFFFF]">
                    Campaign Orchestration Queue
                  </p>
                  <p className="mt-0.5 text-xs text-[#A0A0A0]">
                    Automated WhatsApp Business Cloud API delivery with opt-out filtering
                  </p>
                </div>
                <span className="font-mono text-[10px] tracking-[0.12em] text-[#FFD600] uppercase">
                  Automated Dispatch
                </span>
              </div>

              {/* Campaign Rows */}
              <div className="divide-y divide-[#8F7800]/20 border border-[#8F7800]/25 bg-[#0A0A0A]">
                {[
                  {
                    name: 'Product Onboarding Sequence',
                    group: 'New Signups · Verified Opt-In',
                    template: 'welcome_onboarding_v2',
                    mode: 'Automated Trigger',
                    state: 'Scheduled',
                  },
                  {
                    name: 'Monthly Feature Briefing',
                    group: 'Active Customers · Segment A',
                    template: 'release_digest_template',
                    mode: 'Batch Broadcast',
                    state: 'Dispatched',
                  },
                  {
                    name: 'Renewal Reminder Flow',
                    group: 'Subscription Cohort',
                    template: 'account_renewal_notice',
                    mode: 'Event Webhook',
                    state: 'Ready',
                  },
                ].map((row) => (
                  <div
                    key={row.name}
                    className="grid grid-cols-1 gap-2 px-4 py-3.5 sm:grid-cols-12 sm:items-center"
                  >
                    <div className="sm:col-span-5">
                      <p className="text-xs font-medium text-[#FFFFFF]">{row.name}</p>
                      <p className="mt-0.5 text-[11px] text-[#A0A0A0]">{row.group}</p>
                    </div>
                    <div className="sm:col-span-4">
                      <p className="font-mono text-[11px] text-[#A0A0A0]">{row.template}</p>
                      <p className="mt-0.5 text-[10px] text-[#555555]">{row.mode}</p>
                    </div>
                    <div className="sm:col-span-3 sm:text-right">
                      <span className="font-mono text-[10px] tracking-[0.12em] text-[#FFD600] uppercase">
                        {row.state}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Cloud API Dispatch Pipeline Footer */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { step: '01', label: 'Contact Group Resolution', sub: 'Opt-in consent verified' },
                  { step: '02', label: 'Template Parameter Binding', sub: 'Schema variables mapped' },
                  { step: '03', label: 'Cloud API Dispatch & Webhook', sub: 'Delivery & STOP synced' },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="border border-[#8F7800]/25 bg-[#050505] p-3"
                  >
                    <span className="font-mono text-[10px] text-[#FFD600] tabular-nums">
                      {item.step}
                    </span>
                    <p className="mt-1 text-xs font-medium text-[#FFFFFF]">{item.label}</p>
                    <p className="mt-0.5 text-[11px] text-[#A0A0A0]">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {view === 'templates' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#8F7800]/22 pb-3.5">
                <div>
                  <p className="font-display text-sm font-medium text-[#FFFFFF]">
                    Approved Message Template Inspector
                  </p>
                  <p className="mt-0.5 text-xs text-[#A0A0A0]">
                    Dynamic placeholder binding for Meta Cloud API payloads
                  </p>
                </div>
                <span className="font-mono text-[10px] tracking-[0.12em] text-[#A0A0A0] uppercase">
                  Category · Utility
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                <div className="border border-[#8F7800]/28 bg-[#0A0A0A] p-4 md:col-span-7">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#FFD600] uppercase">
                    Template Payload
                  </p>
                  <p className="mt-2 font-mono text-xs text-[#FFFFFF]">
                    welcome_onboarding_v2
                  </p>
                  <div className="mt-3 space-y-2 border-t border-[#8F7800]/22 pt-3 text-xs leading-[1.65] text-[#A0A0A0]">
                    <p>
                      Hello <span className="font-mono text-[#FFD600]">{'{{1}}'}</span>, your
                      workspace for <span className="font-mono text-[#FFD600]">{'{{2}}'}</span> is
                      now configured.
                    </p>
                    <p className="text-[#555555]">
                      Reply STOP at any time to opt out of future automated updates.
                    </p>
                  </div>
                </div>

                <div className="border border-[#8F7800]/28 bg-[#050505] p-4 md:col-span-5">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#A0A0A0] uppercase">
                    Variable Schema
                  </p>
                  <div className="mt-3 space-y-2.5 font-mono text-[11px]">
                    <div className="flex items-center justify-between border-b border-[#8F7800]/20 pb-2">
                      <span className="text-[#FFD600]">{'{{1}}'}</span>
                      <span className="text-[#A0A0A0]">contact.first_name</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-[#8F7800]/20 pb-2">
                      <span className="text-[#FFD600]">{'{{2}}'}</span>
                      <span className="text-[#A0A0A0]">account.organization</span>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[#555555]">Footer Action</span>
                      <span className="text-[#FFFFFF]">Opt-Out Trigger</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {view === 'audiences' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#8F7800]/22 pb-3.5">
                <div>
                  <p className="font-display text-sm font-medium text-[#FFFFFF]">
                    Contact Grouping &amp; Consent Governance
                  </p>
                  <p className="mt-0.5 text-xs text-[#A0A0A0]">
                    Segmented audiences paired with automatic opt-in / opt-out enforcement
                  </p>
                </div>
                <span className="font-mono text-[10px] tracking-[0.12em] text-[#FFD600] uppercase">
                  Consent Guard Enabled
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="border border-[#8F7800]/28 bg-[#0A0A0A] p-4">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#A0A0A0] uppercase">
                    Contact Groups
                  </p>
                  <div className="mt-3 divide-y divide-[#8F7800]/20 text-xs">
                    {[
                      { group: 'Enterprise Onboarding', policy: 'Explicit Opt-In' },
                      { group: 'Product Release Digest', policy: 'Verified Consent' },
                      { group: 'Support Follow-Up', policy: 'Session Eligible' },
                    ].map((g) => (
                      <div key={g.group} className="flex items-center justify-between py-2.5">
                        <span className="text-[#FFFFFF]">{g.group}</span>
                        <span className="font-mono text-[10px] text-[#FFD600]">{g.policy}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border border-[#8F7800]/28 bg-[#050505] p-4">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#FFD600] uppercase">
                    Opt-Out Suppression Flow
                  </p>
                  <div className="mt-3 space-y-2.5 text-xs text-[#A0A0A0]">
                    <div className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FFD600]" />
                      <span>Inbound webhook detects STOP / UNSUBSCRIBE keywords</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FFD600]" />
                      <span>Contact record immediately marked opted_out in PostgreSQL</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FFD600]" />
                      <span>Excluded automatically from all future campaign broadcasts</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   PROJECT 02 — DOCUMENT MANAGEMENT SYSTEM DASHBOARD VISUAL
   ========================================================================== */
export function DocumentManagementVisual() {
  const [view, setView] = useState<'repository' | 'validation' | 'metadata'>('repository');
  const [selectedDocIndex, setSelectedDocIndex] = useState(0);

  const documents = [
    {
      name: 'vendor_service_agreement.pdf',
      category: 'Legal & Compliance',
      mime: 'application/pdf',
      storage: '/vault/legal/2026/vsa_04.pdf',
      owner: 'Operations Desk',
      checksum: 'SHA-256 Verified',
      workflow: 'Active Record',
    },
    {
      name: 'backend_architecture_spec.docx',
      category: 'Engineering Docs',
      mime: 'application/vnd.openxmlformats',
      storage: '/vault/eng/2026/arch_spec.docx',
      owner: 'Core Engineering',
      checksum: 'SHA-256 Verified',
      workflow: 'Revision Ready',
    },
    {
      name: 'quarterly_audit_ledger.xlsx',
      category: 'Finance Records',
      mime: 'application/vnd.ms-excel',
      storage: '/vault/finance/2026/ledger.xlsx',
      owner: 'Audit Team',
      checksum: 'SHA-256 Verified',
      workflow: 'Archived Copy',
    },
  ];

  const selectedDoc = documents[selectedDocIndex];

  return (
    <div className="overflow-hidden rounded-sm border border-[#8F7800]/40 bg-[#080808]">
      {/* Window Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8F7800]/28 bg-[#0C0C0C] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <FolderArchive className="h-3.5 w-3.5 text-[#FFD600]" aria-hidden="true" />
          <span className="font-mono text-[11px] tracking-[0.12em] text-[#FFFFFF] uppercase">
            Document Control Workspace
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Document Management System views"
          className="flex items-center gap-1 rounded-sm border border-[#8F7800]/30 bg-[#050505] p-0.5"
        >
          {(
            [
              { id: 'repository', label: 'Repository' },
              { id: 'validation', label: 'File Validation' },
              { id: 'metadata', label: 'Metadata & CRUD' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={view === tab.id}
              onClick={() => setView(tab.id)}
              className={`cursor-pointer rounded-sm px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] uppercase whitespace-nowrap transition-colors duration-150 ${
                view === tab.id
                  ? 'bg-[#FFD600] font-semibold text-[#050505]'
                  : 'text-[#A0A0A0] hover:text-[#FFFFFF]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-6">
        {view === 'repository' && (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Document Table */}
            <div className="lg:col-span-8">
              <div className="flex items-center justify-between pb-3">
                <p className="font-display text-sm font-medium text-[#FFFFFF]">
                  Structured Document Vault
                </p>
                <span className="font-mono text-[10px] tracking-[0.12em] text-[#555555] uppercase">
                  Select row to inspect
                </span>
              </div>

              <div className="divide-y divide-[#8F7800]/20 border border-[#8F7800]/28 bg-[#0A0A0A]">
                {documents.map((doc, idx) => {
                  const isSelected = idx === selectedDocIndex;
                  return (
                    <button
                      key={doc.name}
                      type="button"
                      onClick={() => setSelectedDocIndex(idx)}
                      className={`grid w-full cursor-pointer grid-cols-1 gap-1.5 px-4 py-3.5 text-left transition-colors duration-150 sm:grid-cols-12 sm:items-center ${
                        isSelected ? 'bg-[#14120A]' : 'hover:bg-[#0E0E0E]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 sm:col-span-6">
                        <FileCheck2
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isSelected ? 'text-[#FFD600]' : 'text-[#555555]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="truncate font-mono text-xs text-[#FFFFFF]">
                          {doc.name}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#A0A0A0] sm:col-span-4">
                        {doc.category}
                      </div>
                      <div className="font-mono text-[10px] tracking-[0.1em] text-[#FFD600] uppercase sm:col-span-2 sm:text-right">
                        Validated
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Selected Metadata Inspector */}
            <div className="border border-[#8F7800]/28 bg-[#050505] p-4 lg:col-span-4">
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#FFD600] uppercase">
                Selected Record
              </p>
              <p className="mt-2 truncate font-mono text-xs text-[#FFFFFF]">{selectedDoc.name}</p>

              <dl className="mt-4 space-y-2.5 border-t border-[#8F7800]/22 pt-3.5 text-xs">
                <div className="flex justify-between gap-3">
                  <dt className="text-[#555555]">Category</dt>
                  <dd className="text-right text-[#FFFFFF]">{selectedDoc.category}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#555555]">Owner</dt>
                  <dd className="text-right text-[#A0A0A0]">{selectedDoc.owner}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#555555]">Integrity</dt>
                  <dd className="font-mono text-[11px] text-[#FFD600]">{selectedDoc.checksum}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#555555]">Storage</dt>
                  <dd className="truncate font-mono text-[10px] text-[#A0A0A0]">
                    {selectedDoc.storage}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 flex items-center justify-between border-t border-[#8F7800]/22 pt-3 font-mono text-[10px] tracking-[0.1em] text-[#A0A0A0] uppercase">
                <span>CRUD</span>
                <span className="text-[#FFFFFF]">Create · Read · Update · Delete</span>
              </div>
            </div>
          </div>
        )}

        {view === 'validation' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#8F7800]/22 pb-3.5">
              <div>
                <p className="font-display text-sm font-medium text-[#FFFFFF]">
                  Server-Side Secure File Validation Pipeline
                </p>
                <p className="mt-0.5 text-xs text-[#A0A0A0]">
                  Every upload passes layered format, MIME signature, and size boundary checks
                </p>
              </div>
              <ShieldCheck className="h-4 w-4 text-[#FFD600]" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  stage: '01',
                  title: 'Extension Allowlist',
                  rule: 'Rejects executable or disallowed extensions before reading payload',
                },
                {
                  stage: '02',
                  title: 'MIME Type Verification',
                  rule: 'Inspects file signature headers rather than trusting filename suffixes',
                },
                {
                  stage: '03',
                  title: 'Size & Sanitization',
                  rule: 'Enforces upload ceilings and normalizes safe deterministic storage keys',
                },
                {
                  stage: '04',
                  title: 'Atomic Persistence',
                  rule: 'Commits artifact to storage and links relational metadata in PostgreSQL',
                },
              ].map((step) => (
                <div
                  key={step.stage}
                  className="border border-[#8F7800]/28 bg-[#0A0A0A] p-4"
                >
                  <span className="font-mono text-[10px] text-[#FFD600] tabular-nums">
                    Stage {step.stage}
                  </span>
                  <p className="mt-2 font-display text-sm font-medium text-[#FFFFFF]">
                    {step.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-[1.6] text-[#A0A0A0]">{step.rule}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === 'metadata' && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="border border-[#8F7800]/28 bg-[#0A0A0A] p-4 md:col-span-7">
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#FFD600] uppercase">
                Relational Metadata Schema
              </p>
              <pre className="mt-3 overflow-x-auto font-mono text-[11px] leading-[1.7] text-[#A0A0A0]">
                <code>{`{
  "document_id": "doc_8842_vsa",
  "title": "Vendor Service Agreement",
  "category": "Legal & Compliance",
  "mime_type": "application/pdf",
  "validated": true,
  "storage_path": "/vault/legal/2026/vsa_04.pdf",
  "permissions": ["read", "update", "archive"]
}`}</code>
              </pre>
            </div>

            <div className="border border-[#8F7800]/28 bg-[#050505] p-4 md:col-span-5">
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#A0A0A0] uppercase">
                Dynamic CRUD Operations
              </p>
              <ul className="mt-3 space-y-3 text-xs text-[#A0A0A0]">
                <li className="border-b border-[#8F7800]/20 pb-2.5">
                  <span className="font-mono text-[#FFD600]">POST /api/documents/</span>
                  <p className="mt-0.5 text-[11px] text-[#A0A0A0]">
                    Validates file payload &amp; writes metadata record
                  </p>
                </li>
                <li className="border-b border-[#8F7800]/20 pb-2.5">
                  <span className="font-mono text-[#FFD600]">PATCH /api/documents/:id</span>
                  <p className="mt-0.5 text-[11px] text-[#A0A0A0]">
                    Updates classification, tags, and ownership dynamically
                  </p>
                </li>
                <li>
                  <span className="font-mono text-[#FFD600]">DELETE /api/documents/:id</span>
                  <p className="mt-0.5 text-[11px] text-[#A0A0A0]">
                    Controlled archival and synchronized storage cleanup
                  </p>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ==========================================================================
   PROJECT 03 — ATS SCREENING & EVALUATION SYSTEM (CROWN JEWEL SHOWCASE)
   ========================================================================== */
export function ATSScreeningVisual() {
  const [view, setView] = useState<'evaluation' | 'nlp' | 'microservices'>('evaluation');

  const skillMatches = [
    { skill: 'Python & Async Backend', status: 'Exact Match', level: 92 },
    { skill: 'FastAPI Microservices', status: 'Exact Match', level: 88 },
    { skill: 'PostgreSQL & Schema Design', status: 'Exact Match', level: 86 },
    { skill: 'REST API Architecture', status: 'Exact Match', level: 90 },
    { skill: 'NLP / LLM Integration', status: 'Strong Signal', level: 84 },
    { skill: 'Docker & Containerization', status: 'Verified', level: 76 },
  ];

  return (
    <div className="relative overflow-hidden rounded-sm border border-[#FFD600]/45 bg-[#070707]">
      {/* Subtle top yellow ambient sheen for flagship project */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFD600] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_40%_at_75%_0%,rgba(255,214,0,0.09)_0%,transparent_65%)]"
      />

      {/* Top Studio Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#8F7800]/32 bg-[#0B0B0B] px-5 py-3.5 sm:px-6">
        <div className="flex items-center gap-3">
          <Workflow className="h-4 w-4 text-[#FFD600]" aria-hidden="true" />
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#FFFFFF] uppercase">
              ATS Intelligence Console
            </span>
            <span aria-hidden="true" className="text-[#555555]">
              ·
            </span>
            <span className="font-mono text-[10px] tracking-[0.1em] text-[#A0A0A0] uppercase">
              Gemini AI &amp; FastAPI
            </span>
          </div>
        </div>

        {/* Interactive Mode Tabs */}
        <div
          role="tablist"
          aria-label="ATS Screening System views"
          className="flex flex-wrap items-center gap-1 rounded-sm border border-[#8F7800]/35 bg-[#050505] p-0.5"
        >
          {(
            [
              { id: 'evaluation', label: 'Candidate Evaluation' },
              { id: 'nlp', label: 'NLP & Skills Match' },
              { id: 'microservices', label: 'FastAPI Architecture' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={view === tab.id}
              onClick={() => setView(tab.id)}
              className={`cursor-pointer rounded-sm px-3 py-1.5 font-mono text-[10px] tracking-[0.08em] uppercase whitespace-nowrap transition-colors duration-150 ${
                view === tab.id
                  ? 'bg-[#FFD600] font-semibold text-[#050505]'
                  : 'text-[#A0A0A0] hover:text-[#FFFFFF]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Showcase Canvas */}
      <div className="relative z-10 p-5 sm:p-7">
        {view === 'evaluation' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Pane: Parsed Resume & Structured Scoring Breakdown */}
            <div className="space-y-5 lg:col-span-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#8F7800]/25 pb-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-[#FFD600] uppercase">
                    Sample Candidate Dossier · Illustrative Evaluation View
                  </p>
                  <h4 className="mt-1.5 font-display text-lg font-medium text-[#FFFFFF]">
                    Backend Python Engineer — Role Screening
                  </h4>
                </div>
                <span className="font-mono text-xs text-[#A0A0A0]">
                  Rubric · Structured JSON
                </span>
              </div>

              {/* Multi-Criteria Evaluation Matrix */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  {
                    dimension: 'Core Technical Alignment',
                    basis: 'Python, FastAPI, Django & PostgreSQL verified in project history',
                    band: 'Strong Alignment',
                  },
                  {
                    dimension: 'API & System Architecture',
                    basis: 'REST contracts, webhooks & microservice boundary experience',
                    band: 'Strong Alignment',
                  },
                  {
                    dimension: 'AI & NLP Fluency',
                    basis: 'Structured Gemini AI integration & entity extraction pipelines',
                    band: 'Verified Signal',
                  },
                  {
                    dimension: 'Role Readiness & Gaps',
                    basis: 'Recommend probing distributed caching & CI deployment depth',
                    band: 'Interview Focus',
                  },
                ].map((criterion) => (
                  <div
                    key={criterion.dimension}
                    className="border border-[#8F7800]/28 bg-[#0A0A0A] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#FFFFFF]">
                        {criterion.dimension}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-[1.6] text-[#A0A0A0]">
                      {criterion.basis}
                    </p>
                    <p className="mt-3 font-mono text-[10px] tracking-[0.12em] text-[#FFD600] uppercase">
                      {criterion.band}
                    </p>
                  </div>
                ))}
              </div>

              {/* Extracted Entities Footer Bar */}
              <div className="border border-[#8F7800]/25 bg-[#050505] px-4 py-3.5">
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#555555] uppercase">
                  NLP Extracted Entities
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[#A0A0A0]">
                  <span>Python</span>
                  <span className="text-[#8F7800]">·</span>
                  <span>FastAPI</span>
                  <span className="text-[#8F7800]">·</span>
                  <span>Django</span>
                  <span className="text-[#8F7800]">·</span>
                  <span>PostgreSQL</span>
                  <span className="text-[#8F7800]">·</span>
                  <span>Gemini AI</span>
                  <span className="text-[#8F7800]">·</span>
                  <span>REST APIs</span>
                  <span className="text-[#8F7800]">·</span>
                  <span>NLP Pipelines</span>
                </div>
              </div>
            </div>

            {/* Right Pane: Gemini AI Reasoning & Candidate Scoring Panel */}
            <div className="flex flex-col justify-between border border-[#8F7800]/32 bg-[#0A0A0A] p-5 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between border-b border-[#8F7800]/25 pb-3.5">
                  <div className="flex items-center gap-2">
                    <Cpu className="h-3.5 w-3.5 text-[#FFD600]" aria-hidden="true" />
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#FFFFFF] uppercase">
                      Gemini AI Synthesis
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-[#FFD600]">Structured Rubric</span>
                </div>

                {/* Structured Evaluation Summary */}
                <p className="mt-4 text-xs leading-[1.75] text-[#A0A0A0]">
                  Resume demonstrates cohesive backend engineering across Python, Django, FastAPI,
                  and PostgreSQL. Extracted experience aligns directly with API orchestration,
                  automated cloud messaging, and microservice-based AI workflows.
                </p>

                {/* Scoring Criteria Breakdown Bars */}
                <div className="mt-5 space-y-3 border-t border-[#8F7800]/22 pt-4">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#555555] uppercase">
                    Rubric Dimension Weighting
                  </p>
                  {[
                    { label: 'Required Skills Match', ratio: 'High', width: '88%' },
                    { label: 'Backend & DB Depth', ratio: 'High', width: '84%' },
                    { label: 'System Integration Context', ratio: 'Strong', width: '80%' },
                  ].map((bar) => (
                    <div key={bar.label}>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-[#A0A0A0]">{bar.label}</span>
                        <span className="font-mono text-[10px] text-[#FFD600] uppercase">
                          {bar.ratio}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1 w-full bg-[#19170D]">
                        <div
                          className="h-full bg-[#FFD600]"
                          style={{ width: bar.width }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#8F7800]/25 pt-3.5 font-mono text-[10px] text-[#A0A0A0]">
                <span>Recommendation</span>
                <span className="text-[#FFD600] uppercase tracking-[0.12em]">
                  Advance to Technical Review
                </span>
              </div>
            </div>
          </div>
        )}

        {view === 'nlp' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-display text-sm font-medium text-[#FFFFFF]">
                NLP Extraction &amp; Skills Matching Matrix
              </p>
              <p className="mt-1 text-xs text-[#A0A0A0]">
                Cross-referencing parsed resume tokens against structured job description
                requirements
              </p>

              <div className="mt-4 divide-y divide-[#8F7800]/20 border border-[#8F7800]/28 bg-[#0A0A0A]">
                {skillMatches.map((row) => (
                  <div
                    key={row.skill}
                    className="grid grid-cols-12 items-center gap-3 px-4 py-3 text-xs"
                  >
                    <span className="col-span-6 text-[#FFFFFF]">{row.skill}</span>
                    <div className="col-span-3">
                      <div className="h-1 w-full bg-[#19170D]">
                        <div
                          className="h-full bg-[#FFD600]"
                          style={{ width: `${row.level}%` }}
                        />
                      </div>
                    </div>
                    <span className="col-span-3 text-right font-mono text-[10px] text-[#FFD600] uppercase">
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-[#8F7800]/28 bg-[#050505] p-5 lg:col-span-5">
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#FFD600] uppercase">
                Extraction Pipeline Stages
              </p>
              <div className="mt-4 space-y-4 text-xs">
                {[
                  {
                    n: '01',
                    t: 'Document Normalization',
                    d: 'Extracts clean section text from PDF and DOCX resume layouts.',
                  },
                  {
                    n: '02',
                    t: 'Entity & Skill Tokenization',
                    d: 'Identifies frameworks, languages, roles, degrees, and project domains.',
                  },
                  {
                    n: '03',
                    t: 'Semantic Requirement Alignment',
                    d: 'Maps normalized skills against required and preferred role criteria.',
                  },
                  {
                    n: '04',
                    t: 'Gemini AI Rubric Evaluation',
                    d: 'Produces deterministic JSON commentary and transparent scoring.',
                  },
                ].map((stage) => (
                  <div key={stage.n} className="flex items-start gap-3">
                    <span className="font-mono text-[10px] text-[#FFD600] tabular-nums">
                      {stage.n}
                    </span>
                    <div>
                      <p className="font-medium text-[#FFFFFF]">{stage.t}</p>
                      <p className="mt-0.5 text-[11px] leading-[1.55] text-[#A0A0A0]">
                        {stage.d}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {view === 'microservices' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#8F7800]/25 pb-3.5">
              <div>
                <p className="font-display text-sm font-medium text-[#FFFFFF]">
                  Decoupled FastAPI Microservice Topology
                </p>
                <p className="mt-0.5 text-xs text-[#A0A0A0]">
                  Independent Python services communicating over typed Pydantic contracts
                </p>
              </div>
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-[#FFD600] uppercase">
                <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Async Service Mesh</span>
              </div>
            </div>

            {/* Clean Architectural Topology Grid */}
            <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
              {[
                {
                  index: 'SVC 01',
                  name: 'Ingestion Gateway',
                  tech: 'FastAPI · Validation',
                  desc: 'Accepts resume uploads & job specs with strict Pydantic validation.',
                },
                {
                  index: 'SVC 02',
                  name: 'NLP Extractor',
                  tech: 'Python · NLP Parser',
                  desc: 'Segments sections and extracts technical entities & role history.',
                },
                {
                  index: 'SVC 03',
                  name: 'Skills Matcher',
                  tech: 'Scoring Engine',
                  desc: 'Computes deterministic overlap across mandatory & optional skills.',
                },
                {
                  index: 'SVC 04',
                  name: 'Gemini Evaluator',
                  tech: 'Gemini AI · Schema',
                  desc: 'Generates structured reasoning, rubric scores & interview notes.',
                },
                {
                  index: 'SVC 05',
                  name: 'Evaluation Store',
                  tech: 'PostgreSQL · REST',
                  desc: 'Persists candidate evaluations and serves recruiter review views.',
                },
              ].map((svc, idx) => (
                <div
                  key={svc.index}
                  className={`relative flex flex-col justify-between border p-4 ${
                    idx === 3
                      ? 'border-[#FFD600]/65 bg-[#121007]'
                      : 'border-[#8F7800]/28 bg-[#0A0A0A]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-[#FFD600] tabular-nums">
                        {svc.index}
                      </span>
                      <Layers className="h-3 w-3 text-[#8F7800]" aria-hidden="true" />
                    </div>
                    <p className="mt-2.5 font-display text-sm font-medium text-[#FFFFFF]">
                      {svc.name}
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-[#555555]">{svc.tech}</p>
                  </div>
                  <p className="mt-3 border-t border-[#8F7800]/22 pt-2.5 text-[11px] leading-[1.55] text-[#A0A0A0]">
                    {svc.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
