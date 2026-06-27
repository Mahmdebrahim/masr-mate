import { useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";
import { UploadCloud, X, FileText, Image as ImageIcon } from "lucide-react";

export default function TourGuideTwo() {
  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormContext();

  const [fileStatus, setFileStatus] = useState({
    FrontIDUrl: null,
    BackIDUrl: null,
    CriminalRecordUrl: null,
    LicensePdfUrl: null,
  });

  const frontID = watch("FrontIDUrl");
  const backID = watch("BackIDUrl");
  const criminalRecord = watch("CriminalRecordUrl");
  const licensePdf = watch("LicensePdfUrl");

  useEffect(() => {
    const updateStatus = (fieldName, fileList) => {
      if (fileList && fileList.length > 0) {
        setFileStatus((prev) => ({
          ...prev,
          [fieldName]: { name: fileList[0].name, type: fileList[0].type },
        }));
      } else {
        setFileStatus((prev) => ({
          ...prev,
          [fieldName]: null,
        }));
      }
    };

    updateStatus("FrontIDUrl", frontID);
    updateStatus("BackIDUrl", backID);
    updateStatus("CriminalRecordUrl", criminalRecord);
    updateStatus("LicensePdfUrl", licensePdf);
  }, [frontID, backID, criminalRecord, licensePdf]);

  const handleFileSelect = (e, fieldName, acceptType) => {
    const file = e.target.files[0];
    if (!file) return;

    let isValid = true;
    if (acceptType === "pdf") {
      if (file.type !== "application/pdf") isValid = false;
    } else {
      if (!file.type.startsWith("image/")) isValid = false;
    }

    if (!isValid) {
      alert(
        `Please upload a valid ${acceptType === "pdf" ? "PDF" : "Image"} file.`,
      );
      e.target.value = "";
      return;
    }

    setFileStatus((prev) => ({
      ...prev,
      [fieldName]: { name: file.name, type: file.type },
    }));

    setValue(fieldName, e.target.files, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const handleRemoveFile = (fieldName) => {
    setFileStatus((prev) => ({
      ...prev,
      [fieldName]: null,
    }));

    setValue(fieldName, null, { shouldValidate: true, shouldDirty: true });

    const input = document.querySelector(`input[name="${fieldName}"]`);
    if (input) input.value = "";
  };

  const FileUploadBox = ({ name, label, acceptType }) => {
    const hasError = errors[name];
    const fileInfo = fileStatus[name];
    const isUploaded = !!fileInfo;
    const fileName = fileInfo ? fileInfo.name : "";

    return (
      <div className="flex flex-col items-start shrink-0">
        <label
          className={`block text-sm font-medium mb-2 ${hasError ? "text-red-500" : "text-gray-700"}`}
        >
          {label}
        </label>

        <div
          className={`group relative flex flex-col items-center justify-center w-32 h-32 border-2 border-dashed rounded-2xl transition-all overflow-hidden
            ${hasError ? "border-red-400 bg-red-50" : "border-gray-300 hover:border-[#003366]"}
            ${isUploaded && !hasError ? "border-[#10B981] bg-green-50/30" : ""}
          `}
        >
          {isUploaded ? (
            <div className="flex flex-col items-center text-center p-2 w-full h-full justify-center animate-in fade-in zoom-in duration-300 cursor-pointer">
              {acceptType === "pdf" ? (
                <FileText size={32} className="text-[#10B981] mb-2" />
              ) : (
                <ImageIcon size={32} className="text-[#10B981] mb-2" />
              )}
              <span className="text-[#10B981] font-bold text-[10px] leading-tight truncate w-full px-1">
                {fileName}
              </span>

              <button
                type="button"
                onClick={() => handleRemoveFile(name)}
                className="absolute top-1 cursor-pointer right-1 bg-white rounded-full p-1 shadow-sm hover:bg-red-50 text-red-500 z-10"
              >
                <X size={12} />
              </button>
            </div>
          ) : (
            <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer">
              <input
                type="file"
                name={name}
                onChange={(e) => handleFileSelect(e, name, acceptType)}
                className="hidden"
                accept={acceptType === "pdf" ? "application/pdf" : "image/*"}
              />
              <div
                className={`flex flex-col items-center p-2 ${hasError ? "text-red-400" : "text-gray-400 group-hover:text-[#003366]"}`}
              >
                <UploadCloud size={24} />
                <span className="text-[10px] mt-1 text-center leading-tight">
                  {acceptType === "pdf" ? "Upload PDF" : "Upload Image"}
                </span>
              </div>
            </label>
          )}
        </div>

        {hasError && (
          <p className="text-red-500 text-[10px] mt-1 ml-1">
            {errors[name]?.message || "This field is required"}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-gray-5 p-4 rounded-xl border border-transparent">
        <h3 className="text-sm font-bold text-[#003366] mb-4 flex items-center gap-2">
          Required Documents
        </h3>
        <div className="flex flex-wrap justify-between items-start gap-4">
          <FileUploadBox
            name="FrontIDUrl"
            label="Front ID"
            acceptType="image"
          />
          <FileUploadBox name="BackIDUrl" label="Back ID" acceptType="image" />
          <FileUploadBox
            name="CriminalRecordUrl"
            label="Criminal Record"
            acceptType="image"
          />
          <FileUploadBox
            name="LicensePdfUrl"
            label="Licence (PDF)"
            acceptType="pdf"
          />
        </div>
      </div>
    </div>
  );
}
