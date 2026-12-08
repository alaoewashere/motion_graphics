import Darwin
import Foundation
import Security

let service = "WafaCreativeStudioElevenLabs"
let account = "api-key"

guard let buffer = getpass("ElevenLabs API key: ") else {
  fputs("No key was entered.\n", stderr)
  exit(1)
}

let secret = String(cString: buffer)
guard !secret.isEmpty else {
  fputs("No key was entered.\n", stderr)
  exit(1)
}

let match: [String: Any] = [
  kSecClass as String: kSecClassGenericPassword,
  kSecAttrService as String: service,
  kSecAttrAccount as String: account,
]
SecItemDelete(match as CFDictionary)

var item = match
item[kSecValueData as String] = Data(secret.utf8)
item[kSecAttrAccessible as String] = kSecAttrAccessibleWhenUnlockedThisDeviceOnly
let status = SecItemAdd(item as CFDictionary, nil)
memset(buffer, 0, secret.utf8.count)

guard status == errSecSuccess else {
  fputs("Keychain storage failed (\(status)). No key was printed.\n", stderr)
  exit(1)
}
print("Stored securely in macOS Keychain; no project file was changed.")
