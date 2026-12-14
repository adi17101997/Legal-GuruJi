import React from 'react';
import { Lock, Plus, Upload, Download } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';
import FormField from '../common/FormField';

export const LawyerCaseNotesPanel = ({
  notes,
  newNote,
  setNewNote,
  isInternalNote,
  setIsInternalNote,
  onAddNote,
}) => (
  <div className="lg:col-span-7 space-y-6">
    <Card className="p-6 space-y-4">
      <h3 className="text-base font-bold text-navy-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
        Record Proceeding Note / Entry
      </h3>
      <form onSubmit={onAddNote} className="space-y-3">
        <textarea
          rows={3}
          placeholder="Record order summary, evidence tendered, or strategy note..."
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-slate-950"
          required
        />
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={isInternalNote}
              onChange={(e) => setIsInternalNote(e.target.checked)}
              className="rounded text-amber-500 focus:ring-amber-500"
            />
            <span className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
              <Lock className="w-3.5 h-3.5 text-amber-600" /> Internal Chamber Note (Hidden from Client)
            </span>
          </label>
          <Button type="submit" variant="primary" size="sm" className="text-xs">
            <Plus className="w-3.5 h-3.5 mr-1" /> Add Entry
          </Button>
        </div>
      </form>
    </Card>

    <Card className="p-6 space-y-4">
      <h3 className="text-base font-bold text-navy-900 border-b border-slate-100 pb-2">Proceedings History</h3>
      {notes.length === 0 ? (
        <p className="text-xs text-slate-400 text-center py-4">No notes recorded yet.</p>
      ) : (
        <div className="space-y-3">
          {notes.map((note) => (
            <div key={note.id} className={`p-4 rounded-xl border text-xs space-y-1.5 ${note.is_internal ? 'bg-amber-50/70 border-amber-200' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center justify-between text-slate-500">
                <span className="font-bold text-navy-900 flex items-center gap-1.5">
                  {note.author?.full_name}
                  {note.is_internal && <Badge variant="warning" size="xs">Internal Chamber Note</Badge>}
                </span>
                <span>{new Date(note.created_at).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</span>
              </div>
              <p className="text-slate-700 leading-relaxed whitespace-pre-line">{note.note_content}</p>
            </div>
          ))}
        </div>
      )}
    </Card>
  </div>
);

export const LawyerCaseSidebar = ({
  status,
  setStatus,
  nextHearingDate,
  setNextHearingDate,
  courtName,
  setCourtName,
  onUpdateStatus,
  documents,
  selectedFile,
  setSelectedFile,
  uploading,
  onUpload,
}) => (
  <div className="lg:col-span-5 space-y-6">
    <Card className="p-6 space-y-4">
      <h3 className="text-base font-bold text-navy-900 border-b border-slate-100 pb-2">Hearing & Docket Settings</h3>
      <form onSubmit={onUpdateStatus} className="space-y-3 text-xs">
        <FormField
          label="Status"
          name="status"
          as="select"
          options={[
            { label: 'Active', value: 'ACTIVE' },
            { label: 'On Hold', value: 'ON_HOLD' },
            { label: 'Resolved', value: 'RESOLVED' },
            { label: 'Closed', value: 'CLOSED' },
          ]}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        />
        <FormField label="Next Court Hearing Date" name="nextHearingDate" type="date" value={nextHearingDate} onChange={(e) => setNextHearingDate(e.target.value)} />
        <FormField label="Court / Bench" name="courtName" value={courtName} onChange={(e) => setCourtName(e.target.value)} />
        <Button type="submit" variant="gold" size="sm" className="w-full font-bold shadow-gold">Update Case Docket</Button>
      </form>
    </Card>

    <Card className="p-6 space-y-4">
      <h3 className="text-base font-bold text-navy-900 border-b border-slate-100 pb-2">Pleadings & Exhibits</h3>
      <form onSubmit={onUpload} className="space-y-2 p-3 bg-slate-50 rounded-xl border border-slate-200">
        <label className="block text-[11px] font-semibold text-slate-700">Upload Pleading / Petition:</label>
        <input
          type="file"
          onChange={(e) => setSelectedFile(e.target.files[0])}
          className="text-xs text-slate-500 file:mr-2 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-xs file:bg-navy-900 file:text-white w-full"
        />
        <Button type="submit" variant="primary" size="sm" disabled={!selectedFile} isLoading={uploading} className="w-full text-xs mt-1">
          <Upload className="w-3.5 h-3.5 mr-1" /> Attach to Case File
        </Button>
      </form>
      <div className="space-y-2 pt-1">
        {documents.length === 0 ? (
          <p className="text-xs text-slate-400 text-center py-4">No documents in docket.</p>
        ) : (
          documents.map((doc) => (
            <div key={doc.id} className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between text-xs">
              <div className="truncate max-w-[160px]">
                <span className="font-semibold text-navy-900 block truncate">{doc.original_name}</span>
                <span className="text-[10px] text-slate-400">{(doc.file_size / (1024 * 1024)).toFixed(2)} MB</span>
              </div>
              <a href={`http://localhost:5000/api/v1/documents/${doc.id}/download`} target="_blank" rel="noreferrer" className="p-1.5 border border-slate-200 rounded-lg text-gold-600 hover:bg-slate-50">
                <Download className="w-4 h-4" />
              </a>
            </div>
          ))
        )}
      </div>
    </Card>
  </div>
);
